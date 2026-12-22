import type { PracticaHistorica } from './biomaTipos';

/**
 * Prácticas documentadas por ecorregión, fechadas y sin dueño declarado.
 *
 * ESCRITO A MANO. No lo genera ningún montaje y no lo pisa ninguna
 * regeneración — que es exactamente por qué vive acá y no adentro de las
 * fichas. Los catálogos `biomasRegionales*.ts` se rearman desde los paquetes de
 * `_research/`, así que todo lo que se escriba ahí se pierde en el próximo
 * montaje. Esta capa es editorial y transversal: una entrada puede caer sobre
 * una ficha sudamericana, una de Medio Oriente o una argentina vieja, y se
 * escribe siempre igual.
 *
 * POR QUÉ EXISTE
 *
 * 220 de las 242 fichas regionales tienen `saberes: []` a propósito: atribuirle
 * una práctica a un pueblo a escala de ecorregión sería inventar, porque una
 * ecorregión abarca muchos pueblos y ninguno la ocupa entera. El resultado era
 * una sección vacía que se leía como "acá no hay nada", que es falso y además
 * ofensivo. Que no se pueda decir **de quién** es una práctica no impide decir
 * **qué se hizo acá y cuándo**: eso es lo que el registro fecha.
 *
 * CÓMO SE ESCRIBE UNA ENTRADA
 *
 * El contrato completo está en el JSDoc de `PracticaHistorica`, en
 * `biomaTipos.ts`. Lo esencial: el sujeto es el registro y no el terreno; si la
 * fuente nombra al pueblo se lo nombra como lo nombra ella, en `detalle`; y sin
 * fuente publicada no hay entrada.
 *
 * SOBRE LAS FUENTES, QUE ES DONDE ESTO SE ARRUINA
 *
 * Una cita inventada es plausible, corta y pasa cualquier revisión de código.
 * Al armar este archivo, un DOI escrito de memoria para el artículo de los
 * jardines de piedra de Rapa Nui resolvió a un artículo distinto de la misma
 * revista: el identificador existía, el trabajo era otro. Por eso ninguna URL
 * entra acá sin abrirse primero, y por eso el test exige una fuente por
 * práctica: no prueba que la fuente diga lo que decimos —eso no lo puede probar
 * un test— pero deja cada afirmación a un clic de ser desmentida.
 *
 * ESTADO, al 15/12/2026
 *
 * 474 entradas sobre 242 fichas. De las 42 fichas indomalayas que existían al
 * cerrar el 13/12 queda una sin ninguna práctica, `pinar_sumatra`. Las 62 que
 * entraron después (el bloque de Indochina y las 44 que cerraron la región, el
 * 14/12) llegaron sin prácticas: Indomalaya tiene hoy 104 fichas y 63 en cero.
 *
 * - **El 225 entra el 15/12.** La roza karen de Ban Rai Pa, en Thong Pha Phum
 *   (Thaksin University, 2016). Las aldeas de Thung Yai dan 237, pero las de la
 *   parte baja de Thong Pha Phum dan 225.
 * - **El 305 sigue en cero tras otro intento.** El bosque consuetudinario de
 *   Bona ni Dolok (Sipahutar, Tapanuli Utara) tiene reglas escritas, pero la
 *   aldea da 279; el pastoreo gayo de búfalos sueltos (peruweren) se estudió en
 *   aldeas de Linge que dan 278, e Isaq, la cabecera, da 279. El pinar del 305
 *   son sobre todo lomas sin aldeas, y ninguna fuente sitúa una práctica adentro.
 *
 * ESTADO anterior, al 13/12/2026
 *
 * 473 entradas sobre 241 fichas. Indomalaya baja a 2 fichas sin ninguna
 * práctica, de 42.
 *
 * El cierre de Indomalaya fue a buscar las quince fichas que seguían en cero y
 * volvió con doce entradas, una por ficha. Dos ya estaban verificadas desde el
 * lote 4 y esperaban texto: el arroz de recesión del Tonlé Sap (286, con las
 * coordenadas que publica la tesis) y el sonor de Perigi (280, también con
 * coordenada publicada). Las otras diez se ubicaron por nomencladores —GeoNames,
 * PhilAtlas, Who's On First, los mojones de un reglamento indonesio— y cada
 * comentario de ficha dice de cuál salió la coordenada y qué es inferencia.
 *
 * - **Los suludnon de Lambunao entran al cuarto intento.** El resumen del
 *   repositorio de la UPLB ya nombra los hallazgos, y el detalle mes por mes
 *   sale de la tabla 2 del PDF de la revista, que sigue con verificación
 *   anti-bot para navegadores. Se citan las dos URL.
 * - **Dos fuentes son periodísticas** —Down To Earth para el fuego soliga y
 *   Mongabay India para la roza kurumba— porque no apareció un trabajo abierto
 *   con el mismo nivel de detalle. Las dos nombran lugar, mes y mecanismo.
 * - **Quedan dos en cero, con motivo.** `chao_phraya_deciduo` (225): el
 *   candidato de Kaeng Krachan no tiene coordenada de aldea, y las aldeas karen
 *   de Laiwo (Steinmetz y Mather 1996, Thung Yai) dan 237, no 225.
 *   `pinar_sumatra` (305): las aldeas gayo y de Kerinci que se pudieron ubicar
 *   dan 278 o 279; la resina de Pondok Balik de 1906-1939 y el arroz de Tangse
 *   quedan como candidatos sin coordenada; la resina de pino de Gayo Lues
 *   que apareció en el último intento es un estudio de ingresos, no una
 *   práctica.
 * - **Una entró en el último intento.** `pantanos_turba_malaca` (264): el
 *   ratán por turnos de los jakun de Pekan (JTFS 2019). La pesca de Sedili
 *   Kecil sigue rechazada: costera, con coordenada de un blog.
 *
 * ESTADO anterior, al 11/11/2026
 *
 * 460 entradas sobre 227 fichas, de un catálogo de 259. Indomalaya baja a 11
 * fichas sin ninguna práctica, de 38.
 *
 * La repesca de fase 6 pidió seis blancos con nombre y volvió con cuatro
 * entradas y dos vacías declaradas. Entraron tres, y el motivo del rechazo se
 * movió otra vez: ninguna se cayó por la fuente.
 *
 * - **Dos abren ficha y las dos son del taluka de Mulshi.** El devrai de
 *   Kolavade, con la coordenada que publica la tabla 1 del artículo, da 254; el
 *   riego de Paud, del lado seco de la cresta, da 253. Las dos fichas estaban en
 *   cero. La del devrai costó cuatro rutas cerradas —Hindawi, Wiley y CORE
 *   responden con verificación anti-bot, y la Wayback, que tiene el PDF
 *   archivado, estaba caída ese día—: abrió por la copia de Semantic Scholar, y
 *   verificada dio más de lo que la entrega había usado.
 * - **La tercera se mueve de polígono y se monta al lado.** El control mecánico
 *   de defoliadores de Wayanad llegó propuesto para `ghats_sur_deciduo` (270) y
 *   los cinco sitios de encuesta que el artículo publica con coordenada dan los
 *   cinco 271. Va a `ghats_sur_montano`, que pasa de una entrada a dos. El 270
 *   sigue en cero.
 * - **La cuarta es el cuarto fracaso seguido de `pinar_sumatra` —que hasta el
 *   22/11/2026 se llamaba `pinar_toba`, y ahí estaba la mitad del problema—, y
 *   esta vez el
 *   encargo tuvo la mitad de la culpa.** El encargo dijo "Siulak y las laderas
 *   del Gunung Kerinci": Siulak da 305, pero las laderas no. Las tres aldeas de
 *   Kayu Aro Barat donde la entrega fue a buscar —Sungai Asam, Kampung Baru y
 *   Giri Mulyo— dan 279 las tres. Y hay un segundo motivo, nuevo en el circuito:
 *   el host que cita, `repository.pertanian.go.id`, **no tiene registro A**. No
 *   es un 403, ni un anti-bot, ni un 200 engañoso: el nombre no resuelve en
 *   ningún DNS, mientras el dominio padre sí. Van cinco variedades de fuente
 *   cerrada.
 *
 * Para el próximo encargo de este bloque, el 305 queda medido parte por parte:
 * el polígono tiene cinco pedazos y sólo uno está en Kerinci, entre los 1,78° y
 * los 2,32° de latitud sur sobre el filo oeste del valle —Siulak adentro, Sungai
 * Penuh y el lago afuera—; los otros cuatro están en Tapanuli y en Aceh, en
 * torno a 2,19/99,15, 2,77/98,90, 4,39/96,93 y 5,04/96,25. Pedirle una práctica
 * al "pinar de Toba" es pedírsela a un nombre que el polígono no honra.
 *
 * ESTADO anterior, al 06/11/2026
 *
 * 457 entradas sobre 225 fichas, de un catálogo de 259. Indomalaya baja a 13
 * fichas sin ninguna práctica, de 38.
 *
 * Las cuatro que se sumaron no vinieron de un lote de prácticas: vinieron de
 * montar tres fichas de ecorregión. Tres entradas estaban verificadas y sin
 * poder entrar desde los lotes 2, 3 y 6 de fase 6 porque la ficha donde viven
 * no existía —el manglar habitado de Sundarbans (323), la zona seca de Myanmar
 * (294) y el phad del noroeste de Maharashtra (315)—, y las tres fichas se
 * montaron el 05/11/2026. Esto es lo que apareció al desatarlas:
 *
 * - **El phad esperaba ficha y también fuente.** La que traía la entrega,
 *   alojada en `eacpm.gov.in`, no responde por ningún camino. Entró con otra que
 *   sí abre y que además es mejor: la ficha hidrogeológica del distrito de Dhule
 *   de la propia agencia de aguas de Maharashtra, que cuenta 36 bandharas en el
 *   distrito, dice que muchos funcionan y le atribuye, según el registro, más de
 *   mil años. La entrega decía 300 a 400 años citando el documento que no abre.
 * - **La entrada de Myanmar eran dos prácticas en dos ecorregiones.** El trabajo
 *   de Khin fotografía el intercalado de maní y sésamo en Nyaung-U, que da 294,
 *   y la rotación de poroto negro después del arroz en Pyinmana, que da 235. La
 *   entrega las había puesto juntas en `irrawaddy_deciduo`, que es el 235: tenía
 *   razón para la mitad. Las dos entraron, cada una en su ficha, y el 235 pasó
 *   de cero prácticas a una. Thazi y Yamethin, los otros dos municipios que el
 *   trabajo nombra, también dan 235.
 * - **El informe del arroz salino cubre seis bloques y el polígono los parte.**
 *   Gosaba, Kakdwip, Patharpratima, Sagar e Hingalganj dan 323; Sandeshkhali da
 *   282, que es el pantano de agua dulce y ya tiene su propia entrada. La entrada
 *   entra por los cinco primeros y lo dice.
 *
 * Y una nota de método que vale para los próximos lotes: el PDF de Khin es un
 * escaneo sin texto, así que `pypdf` devuelve cuatro páginas vacías. Se leyó
 * extrayendo las imágenes embebidas del PDF y mirándolas. Un PDF que no deja
 * extraer texto no es un PDF cerrado.
 *
 * ESTADO anterior, al 04/11/2026
 *
 * 453 entradas sobre 221 fichas, de un catálogo de 259. El reparto: 71 fichas
 * tienen una sola entrada, 75 tienen dos, 70 llegaron a tres —que es el piso que
 * se busca—, 4 tienen cuatro y una tiene seis. Indomalaya queda con 14 fichas sin
 * ninguna práctica, de 35.
 *
 * El cuarto lote cerró el bloque 1 y fue el peor de los cuatro: de 18 entradas
 * entraron 7. Lo que cambió no es la calidad de la lectura —las once fuentes que
 * abrieron decían lo que la entrega decía— sino que el motivo del rechazo se
 * movió de lugar. Antes se caían por la fuente; ahora se caen por el polígono:
 *
 * - **Tres cayeron en un ECO_ID que no tiene ficha.** El arroz de recesión del
 *   Tonle Sap, que trae las coordenadas publicadas de las doce fincas y las doce
 *   dan 286 y no 285. El sonor de la aldea de Perigi, que da 280 —el mismo
 *   polígono por el que el encargo había rechazado el lebak de Pampangan, veinte
 *   kilómetros al sur—. Y el cultivo mixto de la zona seca de Myanmar, que da 294
 *   y que el encargo había listado explícitamente entre las que no hay que volver
 *   a mandar porque ya está entregado y espera ficha.
 * - **Dos eran una práctica que ya está escrita en este archivo.** El huerto
 *   kandyano llegó propuesto en `sri_lanka_montano` citando el mismo capítulo del
 *   CBD que ya sostiene la entrada de `sri_lanka_humedo_bajo`, y el arroz de
 *   aguas profundas de Bang Kum llegó en `chao_phraya_deciduo` citando el mismo
 *   trabajo de Molle que ya sostiene las dos entradas de `pantanos_chao_phraya`.
 *   El encargo pidió esas dos fichas como "sin relevar", que es verdad del id y
 *   falso de la práctica: el id está vacío porque la práctica de esa zona ya se
 *   montó al lado. Para el próximo lote eso hay que decirlo en el encargo.
 * - **Dos estaban a cuatrocientos kilómetros.** Los dos ensayos de Hardwickia
 *   binata llegaron propuestos en `decan_central_hardwickia` y están en Jhansi,
 *   en Bundelkhand, que el propio trabajo ubica entre los 23°20' y los 26° de
 *   latitud; el 290 no pasa de 21,7°. Se buscó la ficha por el nombre de la
 *   especie que la nombra en vez de por el polígono. Y hay un segundo motivo que
 *   vale aparte: un ensayo en los campos de un centro de investigación no es una
 *   práctica del territorio. Está fechado y ubicado, pero nadie del lugar lo
 *   decidió, y lo que mide es una respuesta. El número que deja igual —a 200
 *   árboles por hectárea la mostaza pierde menos del 5 % hasta el quinto año,
 *   15 % al sexto y 65 % al séptimo— es de calibración y no de esta capa.
 * - **Dos no entraron por la fuente, y las dos son del mismo polígono.** El
 *   soppinabetta de Sringeri y los devrai de Mulshi caían los dos en el 254 y
 *   `ghats_norte_montano` sigue en cero por eso. El soppinabetta tiene su copia
 *   abierta en un servidor del IISc cuyo certificado es de otro dominio, y el
 *   artículo original es de Land Use Policy, de pago; los devrai están en Wiley y
 *   en el espejo CC-BY de Hindawi, y los dos contestan con una verificación
 *   anti-bot. Son fuentes cerradas por el camino y no por la licencia, que es la
 *   categoría más irritante de todas.
 * - **Y una más por lo mismo:** las prácticas de los agricultores suludnon de
 *   Iloilo, tercer intento, con la ficha bien —Jayubo da 231— y las tres rutas
 *   cerradas: ResearchGate, el sitio de la revista y la copia abierta de la UPLB,
 *   las tres detrás de la misma verificación.
 *
 * Lo que sí entró vale la pena mirarlo junto, porque las siete tienen la misma
 * forma: la entrega nombró aldea y distrito. Los vayal kurichiya de Wayanad, los
 * dos pelak de Kerinci, el arroz de una cosecha de los caseríos de Ciptagelar, el
 * pekarangan de Cigaluga, el kaingin de Daraitan y el álamo de Rasulpur-Jattan.
 * Tres de ellas cayeron en la ficha que la entrega propuso.
 *
 * ## 22/11/2026 — el nombre se arregló, que era lo que había que hacer
 *
 * Cuatro lotes seguidos propusieron prácticas del lago Toba para el ECO_ID 305,
 * y la respuesta las cuatro veces fue repetir la advertencia en el encargo. A la
 * cuarta quedó claro que el problema no era el encargo: era que la ficha se
 * llamaba `pinar_toba` y el 305 no es el lago. Pasó a `pinar_sumatra`.
 *
 * Y de paso se corrigió la corrección. Lo que estos comentarios y los encargos
 * repitieron cuatro veces fue «el 305 es el pinar de Kerinci», y eso también
 * nombra el parche equivocado. Medido contra el polígono: la ecorregión son
 * cinco parches, el 56 % de la superficie está en **Aceh** —896 y 635 km², a 286
 * y 391 km del lago—, el 28 % es el parche austral de Barisan cerca del Kerinci
 * y sólo el 16 % está a menos de 120 km del Toba. Ni el lago ni Kerinci: Aceh
 * primero.
 *
 * Y una corrección a lo que decía el estado anterior: `pinar_sumatra` volvió a
 * fallar por tercer lote seguido, pero esta vez el encargo no tuvo la culpa. El
 * 305 es el pinar de Kerinci, y está medido: Siulak, en el extremo noroeste del
 * valle, da 305. Semerap y Jujun, que es donde fue la entrega, están en el
 * extremo sureste, sobre el lago, y dan 279. No es otro valle: es la otra punta
 * del mismo valle.
 *
 * ESTADO anterior, al 02/11/2026
 *
 * 446 entradas sobre 218 fichas, de un catálogo de 257. El reparto importa más
 * que el total: 69 fichas tienen una sola entrada, 75 tienen dos, 70 llegaron a
 * tres —que es el piso que se busca—, 3 tienen cuatro y una tiene cinco.
 * Indomalaya baja de 21 fichas sin prácticas a 15.
 *
 * El tercer lote llegó con 18 entradas, entraron 14 y quedaron montadas como 15,
 * porque el subak balinés cruza el límite entre el 229 y el 230 y se escribió
 * una vez en cada ficha. Nueve de las 14 cayeron en la ficha que la entrega
 * propuso, contra una de once en el lote anterior, y la diferencia no es suerte:
 * este lote nombró aldea y distrito en lugar de región, y así el polígono se
 * resuelve de una. Las cinco que se movieron lo hicieron por nombres de ficha
 * que invitan al error, y `pinar_toba` volvió a ser el peor: el café de la aldea
 * —ése era su nombre entonces; ver abajo por qué dejó de llamarse así—
 * de Horsik, sobre la caldera del lago Toba, cae en `sumatra_montano`, porque el
 * 305 es el pinar de Kerinci y no la orilla del lago que lo nombra. Es el segundo
 * lote consecutivo en que esa ficha se propone y no corresponde.
 *
 * De las 4 que no entraron, dos son contrato y no fuente, y conviene recordarlo
 * antes de volver a pedirlas: una cita un artículo que *recomienda* un esquema de
 * manejo en vez de documentar lo que se hizo, y la otra un estudio de ingresos y
 * viabilidad, que mide rentabilidad y no práctica. Un número de rentabilidad no
 * es una práctica; si sirve, sirve en la capa de aptitud de cultivos, no acá.
 *
 * ESTADO anterior, al 01/11/2026
 *
 * 431 entradas sobre 212 fichas. De las 18 entradas del segundo lote entraron 11,
 * y de esas 11 sólo una cayó en la ficha que la entrega había propuesto; las otras
 * diez se movieron preguntándole a RESOLVE por la coordenada del lugar declarado.
 * Las 7 que no entraron fue por tres motivos: dos porque el polígono que les
 * corresponde todavía no tiene ficha —el manglar de Sundarbans y la zona seca del
 * Irrawaddy—, una porque el lugar queda partido entre dos fichas y no se pudo
 * decidir, y cuatro porque la fuente citada no abre. El id que viene en la entrega
 * es una propuesta; lo que se verifica es el lugar.
 *
 * ESTADO anterior, al 24/10/2026
 *
 * 420 entradas sobre 203 fichas. 60 fichas tenían una sola entrada, 72 dos, 68
 * tres y 3 cuatro. Indomalaya, el único hueco real de cobertura, bajaba de las
 * 32 fichas que el encargo listó a 29: abren la zona seca de Sri Lanka y las dos
 * ecorregiones entre las que se reparten las terrazas de Ifugao. Son 30 en
 * realidad, porque `decan_central_hardwickia` se montó después de escribirse esa
 * lista y nació sin prácticas.
 *
 * ESTADO anterior, al 10/10/2026
 *
 * 408 entradas sobre 200 fichas. El catálogo tiene 254 —242 regionales más 12
 * escritas a mano en `contexto.ts`—, así que 54 siguen sin práctica, y no son
 * todas lo mismo: 32 son las de Indomalaya, montadas en septiembre de 2026 y
 * nunca relevadas, que es un hueco real; las otras 22 no son un pendiente sino
 * veintidós decisiones de no sostener una afirmación con una fuente que no
 * alcanzaba —islas oceánicas sin agricultura documentada, manglares y desiertos
 * donde la bibliografía habla de un país entero y no de la ecorregión—. El
 * motivo de cada vacío está escrito una por una en
 * `COBERTURA_COMPLEMENTO_F_CIERRE.md`.
 *
 * Lo que sigue no es la cobertura sino el espesor, que es desigual: 60 fichas
 * tienen una sola entrada, 72 tienen dos y 68 llegaron a tres, que es el piso
 * que se busca. Los encargos siguen en `_research/_encargos/`; cada lote se
 * verifica abriendo las URLs antes de montarlo.
 */
export const PRACTICAS_POR_FICHA: Record<string, PracticaHistorica[]> = {
  // ── Centro de México ────────────────────────────────────────────────────────
  centro_mexico_volcanes_bajio: [
    {
      practica: 'Chinampa',
      periodo: 'Prehispánica; en uso continuo en Xochimilco',
      tipo: 'suelo',
      vigencia: 'en_uso',
      detalle:
        'Plataformas de cultivo ganadas al lago, delimitadas con estacas vivas de ahuejote —el sauce nativo, que sujeta el borde con la raíz— y rellenadas con dos capas: una de materia orgánica y otra del lodo del fondo. El canal que las separa tiene metro y medio de profundidad y hace tres trabajos a la vez: riega por subirrigación, transporta, y es de donde sale la enmienda. La fertilidad no se repone con insumo externo sino retirando la vegetación acuática del canal, lo que de paso evita que el agua se eutrofice. La FAO lo reconoció como sistema del patrimonio agrícola mundial en 2017.',
      fuentes: [
        { label: 'FAO SIPAM — Sistema agrícola chinampero, México', url: 'https://www.fao.org/giahs/giahs-around-the-world/mexico-chinampas-agricultural-system/en' },
      ],
    },
    {
      practica: 'Metepantle',
      periodo: 'Más de 3.000 años según la FAO; en uso',
      tipo: 'suelo',
      vigencia: 'en_uso',
      detalle:
        'Terrazas de ladera con el borde plantado de maguey, y adentro maíz, poroto, zapallo y las hierbas espontáneas que se cosechan como quelites. La hilera de agave hace de estructura: sujeta el bordo, frena la escorrentía y produce por su cuenta —aguamiel, fibra, forraje—, de modo que la obra de conservación no compite con la superficie productiva sino que la amplía. La FAO lo reconoció en 2025 y lo describe en las zonas montañosas de Tlaxcala.',
      fuentes: [
        { label: 'FAO SIPAM — Sistema agrícola ancestral Metepantle, Tlaxcala', url: 'https://www.fao.org/giahs/giahs-around-the-world/mexico-meteplante/en' },
      ],
    },
    {
      practica: 'Extracción del aguamiel y producción de pulque (tlachiquero)',
      periodo: 'Práctica documentada en Puebla y Tlaxcala en 2015-2016; en retroceso desde mediados del siglo XX',
      tipo: 'cultivo',
      vigencia: 'en_retroceso',
      detalle:
        'Productores de cuatro municipios de Puebla y Tlaxcala cultivan principalmente Agave salmiana en parcelas de dos a tres hectáreas y extraen aguamiel raspando la piña a los diez o catorce años. Los tlachiqueros —especialistas en la extracción— ajustan la operación al ciclo lunar: tapan con luna llena y agujerean con luna creciente para reducir la pudrición. La superficie sembrada cayó de más de doce mil hectáreas en 1960 a menos de mil en 2014; el artículo documenta sin embargo la persistencia del cultivo y del conocimiento asociado en las comunidades estudiadas, junto con la integración del maguey en bordos tipo metepantle.',
      fuentes: [
        { label: 'Álvarez-Duarte et al. (2018) — Conocimiento tradicional, cultivo y aprovechamiento del maguey pulquero en los municipios de Puebla y Tlaxcala, Polibotánica 45: 205-229', url: 'https://www.scielo.org.mx/scielo.php?pid=S1405-27682018000100205&script=sci_arttext_plus&tlng=es' },
      ],
    },
  ],

  // ── Altiplano del Titicaca ──────────────────────────────────────────────────
  puna_humeda_central: [
    {
      practica: 'Campos elevados (waru waru, suka kollus)',
      periodo: 'Desde ~1000 a.C.; los fechados asociados llegan al inicio de nuestra era',
      tipo: 'suelo',
      vigencia: 'historica',
      detalle:
        'Plataformas de cultivo levantadas sobre la llanura lacustre, separadas por canales de agua. El canal es el instrumento: acumula calor durante el día y lo devuelve de noche, lo que sube la temperatura del cultivo un par de grados y corre el riesgo de helada en un altiplano donde la helada es el límite real, no la lluvia. Además drena el exceso y el sedimento que se saca del fondo vuelve a la plataforma como abono. Erickson fechó su origen alrededor del 1000 a.C. —bastante antes de lo que se suponía— y reconstruyó parcelas experimentales en Huatta para medir la mano de obra, que resultó menor que la estimada cuando el campo se usa por generaciones.',
      fuentes: [
        { label: 'Erickson, C. (1988) — Raised Field Agriculture in the Lake Titicaca Basin, Expedition 30(3), Penn Museum', url: 'https://www.penn.museum/sites/expedition/raised-field-agriculture-in-the-lake-titicaca-basin/' },
        { label: 'Erickson, C. (1987) — The dating of raised-field agriculture in the Lake Titicaca Basin (PDF, Univ. of Pennsylvania)', url: 'https://anthropology.sas.upenn.edu/sites/default/files/page/EricksonDatingRaisedFieldAgricultureLakeTiticacvaBasinPeru1987.pdf' },
      ],
    },
    {
      practica: 'Laimes y aynokas (rotación comunal por sectores)',
      periodo: 'Sistema ancestral; documentado como vigente por FAO en 2018',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'En la cuenca del Titicaca las comunidades dividen el territorio en sectores —laimes o aynokas— que rotan entre cinco y veinte años de cultivo seguidos de años de descanso. El turno sincroniza a toda la comunidad en el mismo sector a la vez, facilitando el control de heladas, plagas y acceso al riego comunal; su diseño implica planificación a escala de cuenca, no de parcela.',
      fuentes: [
        { label: 'FAO SIPAM — Andean Agriculture of Peru: aynokas y sistema de rotación comunal', url: 'https://www.fao.org/giahs/giahs-around-the-world/peru-andean-agriculture/en/' },
      ],
    },
    {
      practica: 'Pastoreo de camélidos en bofedales de altura',
      periodo: 'Más de 3000 años, desde tiempos prehispánicos hasta la actualidad',
      tipo: 'ganaderia',
      vigencia: 'en_uso',
      detalle:
        'En los bofedales de la puna húmeda, llamas y alpacas se crían dentro de sistemas comunitarios que articulan pastoreo, reproducción y cuidado de humedales. La diversidad de razas nativas adaptadas a la altitud y los saberes de manejo del rebaño (tama) son conocimiento aplicado para diseñar sistemas de pastoreo en altura y evaluar la carga máxima sin degradar el humedal.',
      fuentes: [
        { label: 'FAO y Ministerio de Agricultura de Chile — Ganadería camélida sostenible en el territorio altoandino', url: 'https://www.fao.org/americas/publications/enfoques/ganaderia-camelida/' },
      ],
    },
  ],

  // ── Rapa Nui ────────────────────────────────────────────────────────────────
  rapa_nui_bosque_subtropical_transformado: [
    {
      practica: 'Acolchado de piedra y recintos (manavai)',
      periodo: 'Primeros fechados en los siglos XIV y XV; uso más intenso entre el XVI y el XVIII',
      tipo: 'suelo',
      vigencia: 'historica',
      detalle:
        'Dos tecnologías que resuelven el mismo problema en una isla sin ríos permanentes: el recinto circular de piedra, que corta el viento y levanta la humedad adentro, y el acolchado lítico, que es roca volcánica esparcida sobre la superficie. La piedra baja la evaporación, amortigua la oscilación térmica sobre la raíz, protege de la erosión eólica e hídrica y va liberando nutrientes al meteorizarse. Es una respuesta de suelo y no de riego, y por eso es la referencia cuando el problema no es cuánta agua llega sino cuánta se queda. El relevamiento por imágenes satelitales de Ladefoged y colegas mostró que la práctica cubría buena parte de la isla, no unos pocos sitios.',
      fuentes: [
        { label: 'Ladefoged, T. et al. (2013) — The distribution of rock gardens on Rapa Nui as determined from satellite imagery, Journal of Archaeological Science', url: 'https://www.sciencedirect.com/science/article/abs/pii/S0305440312004049' },
      ],
    },
    {
      practica: 'Traslado de cultivos fundacionales durante la colonización inicial de Rapa Nui',
      periodo: 'Aprox. 1000–1300 d.C.; gránulos de almidón en herramientas de obsidiana del sitio Anakena',
      tipo: 'cultivo',
      vigencia: 'historica',
      detalle:
        'El análisis de gránulos de almidón en 20 herramientas de obsidiana del nivel más antiguo del sitio Anakena (1000–1300 d.C.) identificó cultivos de origen americano e indopacífico: árboles del pan (Artocarpus altilis), jengibre, taro, ñame y batata (el registro más temprano de Ipomoea batatas en el Pacífico), junto a yuca, achira y Xanthosoma de origen sudamericano. Los resultados demuestran el traslado intencional de cultivos fundacionales durante la colonización inicial de la isla y documentan un contacto transpacífico entre Polinesia y Sudamérica en el registro botánico de Rapa Nui.',
      fuentes: [
        { label: 'Berenguer & Clavero (2024) — Identification of breadfruit and South American crops introduced during early settlement of Rapa Nui, PLOS ONE', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10954183/' },
      ],
    },
  ],

  // ── Montañas de Omán ────────────────────────────────────────────────────────
  hajar_falaj: [
    {
      practica: 'Falaj',
      periodo: 'El expediente de UNESCO lo data desde ~500 d.C.; en uso',
      tipo: 'agua',
      vigencia: 'en_uso',
      detalle:
        'Galería que capta el agua del acuífero aluvial en la cabecera del valle y la conduce por gravedad, bajo tierra, a veces durante kilómetros, hasta salir a la superficie donde está el oasis. No hay bombeo y no hay evaporación en el trayecto; el caudal lo fija el acuífero y no una decisión, lo que pone un techo natural a la extracción. Alrededor del canal hay una institución de reparto por turnos de tiempo, más miradores, aljibes y molinos. UNESCO inscribió cinco aflaj en 2006 como muestra de un sistema todavía vivo.',
      fuentes: [
        { label: 'UNESCO — Sistemas de riego aflaj de Omán (2006)', url: 'https://whc.unesco.org/es/list/1207/' },
      ],
    },
    {
      practica: 'Terrazas colgantes jalba con abono de caprinos en Al Jabal Al Akhdar',
      periodo: 'Más de 1.500 años de agricultura irrigada documentados; vigente en 2021',
      tipo: 'suelo',
      vigencia: 'en_retroceso',
      detalle:
        'En las laderas de Al Jabal Al Akhdar, Omán, agricultores construyeron terrazas de piedra de 1,7 a 30 m² llamadas jalba para cultivar granados, rosas, duraznos y nueces con agua de aflaj. Cada parcela recibe abono de caprinos y ovinos producido localmente; el acceso a las terrazas más altas demanda hasta una hora de caminata. Buerkert y colaboradores (2021) documentan que la intensificación en terrazas bajas y el abandono de las altas se explica por los altos costos de trabajo y transporte, no por pérdida de conocimiento.',
      fuentes: [
        { label: 'Buerkert et al. (2021) — Hanging gardens of Oman: traditional agroforestry terraces on mountain slopes, Scientific Reports 11:7258', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8032693/' },
      ],
    },
    {
      practica: 'Fertilizacion con estiercol de caprinos y abono organico en oasis de montana del Hajar, Oman',
      periodo: 'Practica documentada en oasis de montana del Hajar con continuidad hasta el presente; publicado en 2022',
      tipo: 'suelo',
      vigencia: 'en_uso',
      detalle:
        'Schlecht y colaboradores (2022) documentaron el sistema de fertilizacion con estiercol de caprinos en los oasis de montana del Hajar, Oman: el ganado caprino pastoreado en las laderas rocosas produce estiercol que los agricultores recolectan y aplican manualmente en las terrazas jalba irrigadas por aflaj. El estudio cuantifica los ciclos de nutrientes entre el ganado, las terrazas y los cultivos de granada, durazno y rosa, y documenta que la integracion del ganado caprino con el sistema de terrazas es la practica que ha sostenido la fertilidad del suelo de los oasis durante mas de 1500 anos. La fuente identifica la disminucion del ganado caprino como una de las causas del abandono de las terrazas altas, ya que sin la fuente local de estiercol no es costeable mantener la fertilidad en laderas de dificil acceso.',
      fuentes: [
        { label: 'Schlecht et al. (2022) — Nutrient cycling in Omani mountain oases: goat manure and terrace agriculture, Frontiers in Sustainable Food Systems (PubMed Central)', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9651582/' },
      ],
    },
  ],

  // ── Meseta iraní ────────────────────────────────────────────────────────────
  kavir_cuencas_endorreicas: [
    {
      practica: 'Qanat',
      periodo: 'Milenios; UNESCO inscribió once qanats en 2016',
      tipo: 'agua',
      vigencia: 'en_retroceso',
      detalle:
        'La misma idea que el falaj, en la escala de una meseta entera: un túnel con pendiente mínima que saca a la superficie, por gravedad, el agua dulce del abanico aluvial en la salida de la montaña, sin tocar la freática salada del fondo de cuenca. Sostuvo ciudades durante tres mil años en un lugar donde el agua entra y no sale. Está en retroceso por una razón concreta y no por abandono cultural: la perforación masiva de pozos profundos desde los años sesenta bajó el nivel del acuífero, secó miles de qanats y produjo hundimientos del terreno de decenas de centímetros por año en Teherán y Kermán.',
      fuentes: [
        { label: 'UNESCO — The Persian Qanat (2016)', url: 'https://whc.unesco.org/en/list/1506/' },
      ],
    },
    {
      practica: 'Herbolaria medicinal de las comunidades rurales de la provincia de Kerman (SE de Irán)',
      periodo: 'Documentado en entrevistas de campo; práctica con raíces históricas en la región',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'En la provincia de Kerman (Irán suroriental), 217 curanderos tradicionales (hakims) aportaron datos sobre 402 taxones de plantas medicinales de 73 familias. Lamiaceae, Asteraceae y Apiaceae concentran la mayor diversidad. La decocción acuosa es la forma de preparación predominante. El estudio es el primer relevamiento integral de la farmacopea popular de una región de transición entre los desiertos centrales de Irán y el altiplano del Zagros, y destaca el conocimiento botánico de comunidades semi-áridas con escasa documentación previa.',
      fuentes: [
        { label: 'Hosseini & Bibak (2021) — Ethnobotany of the medicinal plants used by the ethnic communities of Kerman province, SE Iran, J Ethnobiol Ethnomed', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8082778/' },
      ],
    },
  ],

  // ── Norteamérica ──────────────────────────────────────────────────────────────
  bosque_templado_caducifolio_este: [
    {
      practica: 'Quemas dirigidas para favorecer robles y castaños',
      periodo: 'Anterior al asentamiento europeo; la fuente no fija una fecha inicial',
      tipo: 'fuego',
      vigencia: 'historica',
      detalle:
        'La síntesis histórica del este de Estados Unidos documenta quemas dirigidas para favorecer árboles productores de frutos secos, especialmente robles y castaños. El fuego de baja intensidad reducía el sotobosque y sostenía una estructura abierta: una respuesta a la pérdida de luz, accesibilidad y producción útil que aparece cuando el bosque cierra.',
      fuentes: [
        { label: 'National Park Service — Indigenous Fire Practices Shape our Land', url: 'https://www.nps.gov/subjects/fire/indigenous-fire-practices-shape-our-land.htm' },
      ],
    },
    {
      practica: 'Intercultivo de las Tres Hermanas por los Haudenosaunee',
      periodo: 'Con evidencia arqueologica desde ca. 1070 d.C.; practicado por al menos 500 anos',
      tipo: 'cultivo',
      vigencia: 'historica',
      detalle:
        'La revision historica de Ngapo et al. (2021) documenta el sistema de intercultivo haudenosaunee que combina maiz, poroto y zapallo en la misma parcela: el maiz actua como espaldera para los porotos trepadores, los porotos fijan nitrogeno atmosferico que fertiliza el suelo, y el zapallo cubre el terreno con sus hojas anchas para suprimir malezas y retener humedad. La evidencia arqueologica situa el sistema en el noreste de Norteamerica desde ca. 1070 d.C. con al menos 500 anos de practica sostenida. La fuente incluye analisis de la preparacion alimentaria indigena con los tres cultivos.',
      fuentes: [
        { label: 'Ngapo et al. (2021) — Three Sisters intercropping Indigenous food preparation, Foods / PMC8001537', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8001537/' },
      ],
    },
  ],
  pradera_pastos_altos: [
    {
      practica: 'Quema de pradera para renovar forraje y concentrar bisontes',
      periodo: 'Durante los últimos ~5.000 años, según la síntesis del parque',
      tipo: 'fuego',
      vigencia: 'historica',
      detalle:
        'El registro histórico-ecológico de las praderas altas documenta quemas que producían rebrotes nutritivos y atraían las manadas hacia sectores previsibles. La práctica resolvía dos límites del pastizal: la acumulación de material seco y la movilidad extrema del recurso animal, a la vez que frenaba el avance de arbustos y árboles.',
      fuentes: [
        { label: 'National Park Service — Fire Regime, Tallgrass Prairie National Preserve', url: 'https://www.nps.gov/tapr/learn/nature/fire-regime.htm' },
      ],
    },
    {
      practica: 'Recolección de timpsila (nabo silvestre) por mujeres Mandan, Hidatsa y Arikara',
      periodo: 'Práctica ancestral; documentada en Knife River Indian Villages National Historic Site',
      tipo: 'recoleccion',
      vigencia: 'historica',
      detalle:
        'Las mujeres Mandan, Hidatsa y Arikara recolectaban timpsila (Psoralea esculenta, nabo silvestre) en las praderas altas, lo pelaban con los dientes, trenzaban las raíces para secarlas al sol y las almacenaban en fosas subterráneas. El Servicio de Parques documenta que este sistema de recolección y almacenamiento era parte central de la economía de subsistencia, junto con la caza de bisontes y el cultivo de maíz, en las aldeas del río Knife.',
      fuentes: [
        { label: 'National Park Service — Subsistence at Knife River Indian Villages', url: 'https://www.nps.gov/articles/subsistence.htm' },
      ],
    },
    {
      practica: 'Horticultura en llanuras aluviales del río Missouri: maíz, zapallo, girasol y tabaco por mujeres Mandan, Hidatsa y Arikara',
      periodo: 'Pre-contacto hasta siglo XIX; documentado en Knife River Indian Villages National Historic Site',
      tipo: 'cultivo',
      vigencia: 'historica',
      detalle:
        'Las mujeres Mandan, Hidatsa y Arikara cultivaban parcelas de tres a cinco acres en las llanuras aluviales fértiles del río Missouri, produciendo maíz de cuatro variedades, zapallo, girasol y tabaco en excedentes suficientes para el comercio interregional con pueblos nómades. El recurso NPService "Teaching with Historic Places" sobre las aldeas del río Knife documenta que los jardines ribereños eran el núcleo económico de las aldeas permanentes: la preparación de suelo comenzaba en primavera con herramientas de escápula de bisonte, y el almacenamiento en fosas forradas de hierba extendía el abastecimiento a través del invierno. La práctica dependía de la elevada fertilidad del aluvión y del régimen hídrico natural del río, no de irrigación artificial.',
      fuentes: [
        { label: 'National Park Service Teaching with Historic Places — Knife River: Early Village Life on the Plains', url: 'https://home.nps.gov/articles/knife-river-early-village-life-on-the-plains-teaching-with-historic-places.htm' },
      ],
    },
  ],
  pradera_mixta: [
    {
      practica: 'Mosaico de fuego y pastoreo',
      periodo: 'Régimen histórico anterior a la transformación agrícola moderna',
      tipo: 'fuego',
      vigencia: 'en_uso',
      detalle:
        'La documentación ecológica describe praderas formadas por la interacción de incendios —naturales y humanos— con el pastoreo. Quemar parches en momentos distintos crea un mosaico de alturas y edades de vegetación que distribuye el pastoreo y evita que toda la superficie quede simultáneamente rasa o envejecida; hoy el principio se usa en manejo por parches.',
      fuentes: [
        { label: 'National Park Service — Patch-Burn Grazing', url: 'https://www.nps.gov/articles/000/patch-burn-grazing.htm' },
      ],
    },
    {
      practica: 'Horticultura sedentaria Hidatsa y Mandan: maíz, calabaza, girasol y frijol',
      periodo: 'Documentada por testimonio de Buffalo Bird Woman; anterior al siglo XIX',
      tipo: 'cultivo',
      vigencia: 'historica',
      detalle:
        'Las mujeres Hidatsa y Mandan cultivaban parcelas de tres a cinco acres con maíz, calabaza, girasoles y frijoles cerca del río Missouri, usando la ribera aluvial como zona fértil. El testimonio de Buffalo Bird Woman, documentado por el Servicio Histórico de Dakota del Norte, describe la selección de semillas, la preparación de suelo y el almacenamiento subterráneo de la cosecha en fosas forradas de hierba. El sistema era la base alimentaria de las aldeas estables en la pradera mixta.',
      fuentes: [
        { label: 'State Historical Society of North Dakota — Indian Gardening in the Northern Plains', url: 'https://history.nd.gov/exhibits/gardening/indiangardening1.html' },
      ],
    },
    {
      practica: 'Curtido de pieles de bisonte por mujeres Cheyenne: raspado, tratamiento con seso y ahumado',
      periodo: 'Pre-contacto hasta mediados del siglo XIX; documentado en Bent\'s Old Fort NHS',
      tipo: 'recoleccion',
      vigencia: 'historica',
      detalle:
        'Las mujeres Cheyenne procesaban las pieles de bisonte cazadas mediante una secuencia de tres etapas: raspado con herramientas de hueso para eliminar carne y grasa, impregnación durante varios días con una pasta de sesos, hígado y médula ósea del mismo animal que ablandaba la fibra, y ahumado final que fijaba la flexibilidad y la impermeabilidad. El Servicio de Parques en Bent\'s Old Fort documenta que el proceso de una sola piel podía llevar hasta dos semanas y era trabajo exclusivamente femenino, que requería fuerza, conocimiento y herramientas específicas transmitidas de madre a hija. Las pieles procesadas se usaban en vestimenta, coberturas de tipis y comercio: la economía del bisonte dependía tanto del procesamiento como de la cacería.',
      fuentes: [
        { label: 'National Park Service — Bent\'s Old Fort NHS: The Business of Bison Robes (Hunting and Processing)', url: 'https://www.nps.gov/articles/000/beol_business-of-bison.htm' },
      ],
    },
  ],
  pradera_pastos_cortos: [
    {
      practica: 'Fuego para conducir caza y estimular rebrote',
      periodo: 'Antes de 1875; la fuente no establece una fecha inicial segura',
      tipo: 'fuego',
      vigencia: 'historica',
      detalle:
        'La historia ambiental de las Grandes Llanuras registra fuegos deliberados para conducir animales o atraerlos después al rebrote. En la pradera corta, donde el agua y el forraje son discontinuos, el momento y la posición de la quema modificaban la distribución de la caza; no equivale a recomendar una quema sin prescripción actual.',
      fuentes: [
        { label: 'National Park Service — Fire History of the Great Plains', url: 'https://www.nps.gov/lamr/learn/nature/fire-history-of-the-great-plains.htm' },
      ],
    },
    {
      practica: 'Saltos de bisonte: cacería comunal en barrancas de las praderas',
      periodo: 'Practicada durante milenios antes de la extinción funcional de los bisontes en el siglo XIX',
      tipo: 'recoleccion',
      vigencia: 'historica',
      detalle:
        'Las comunidades de las Grandes Llanuras organizaban saltos de bisonte en los que corredores ("lobos") formaban una V humana para dirigir las manadas hacia una barranca. Cincuenta bisontes producían entre 11.000 y 20.000 libras de carne que se procesaba, secaba y almacenaba. El Servicio de Parques documenta que los saltos se practicaron durante miles de años y fueron reemplazados por el uso del caballo, que permitió caza individual más eficiente; no constituyen una recomendación de manejo actual.',
      fuentes: [
        { label: 'National Park Service — Bison Bellows: The Buffalo Jump (2016)', url: 'https://www.nps.gov/articles/bison-bellows-3-31-16.htm' },
      ],
    },
    {
      practica: 'Recoleccion y procesamiento de plantas silvestres nativas de la pradera corta para alimentacion',
      periodo: 'Precontacto; analisis nutricional documentado en 2018',
      tipo: 'recoleccion',
      vigencia: 'historica',
      detalle:
        'Kindscher et al. (2018) examinaron 50 especies de plantas nativas del centro de los Estados Unidos usadas tradicionalmente por pueblos indigenas de la Gran Llanura para alimentacion. En la pradera corta destacan la calabaza buffalo (Cucurbita foetidissima), gramineas silvestres, Chenopodium (quinoa silvestre) y amaranto, recolectados estacionalmente y procesados para obtener semillas, frutos y hojas con alto contenido proteico y de fibra dietetica. El analisis nutricional de las 50 especies documenta tecnicas de recoleccion selectiva y procesamiento que permitieron aprovecharlas en climas semiaridos de la Gran Llanura.',
      fuentes: [
        { label: 'Kindscher et al. (2018) — Nutritional Properties of Native Plants and Traditional Foods from the Central United States, Ethnobiology Letters 9(2)', url: 'https://ojs.ethnobiology.org/index.php/ebl/article/view/1219' },
      ],
    },
  ],
  desiertos_calidos_norteamericanos: [
    {
      practica: 'Canales de riego de los valles del Salt y Gila',
      periodo: 'Desde alrededor de 300 a.C.; continuidad arqueológica hasta ca. 1450 d.C.',
      tipo: 'agua',
      vigencia: 'historica',
      detalle:
        'El registro del valle del Salt documenta cientos de kilómetros de canales excavados para llevar crecidas fluviales a campos de maíz, frijol, calabaza y algodón. La red convertía un río alternadamente seco y torrencial en agua distribuible, resolviendo la aridez y permitiendo cultivar superficies estables durante siglos. El Servicio de Parques atribuye la obra a los hohokam y la fecha desde alrededor del 300 a.C.',
      fuentes: [
        { label: 'National Park Service — Arizona: Crosscut Powerplant', url: 'https://www.nps.gov/articles/arizona-crosscut-powerplant.htm' },
      ],
    },
    {
      practica: 'Cosecha de frutos de saguaro y capullos de cholla por los Tohono O\'odham',
      periodo: 'Practicada durante milenios en el desierto sonorense; vigente en la actualidad',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'Los Tohono O\'odham realizan anualmente entre junio y julio la cosecha del fruto del saguaro (baidaj), acompanada de ceremonias religiosas y reuniones comunitarias que refuerzan la identidad cultural. Utilizan varas largas hechas con costillas de saguaro seco para derribar los frutos maduros desde lo alto de los cactus. Por separado, recolectan capullos de cholla (Cylindropuntia spp.) con pinzas articuladas de madera antes de que las espinas endurezcan. El Servicio de Parques documenta ambas practicas como elementos activos de la cultura O\'odham en el desierto de Sonora, con la cosecha descrita a partir de informantes directos de la comunidad.',
      fuentes: [
        { label: 'NPS (2024) — Native Peoples of the Sonoran Desert: The O\'odham', url: 'https://www.nps.gov/articles/oodham.htm' },
      ],
    },
  ],
  estepa_arbustiva_gran_cuenca: [
    {
      practica: 'Recolección y procesamiento de piñones',
      periodo: 'Con evidencia de uso de plantas del pinar-enebral desde hace hasta ~10.000 años',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'Los materiales arqueológicos y la síntesis histórica documentan el uso prolongado de los pinares-enebrales y el fuerte valor alimentario de sus piñones. Concentrar la cosecha otoñal y procesar una semilla densa en energía permitía guardar alimento para el invierno en una cuenca árida con productividad muy variable entre años.',
      fuentes: [
        { label: 'National Park Service — Pinyon-Juniper Woodlands: Anthropogenic Use and Post-settlement Stressors', url: 'https://www.nps.gov/articles/pinyon-juniper-woodlands-anthropogenic-use.htm' },
      ],
    },
    {
      practica: 'Transporte y procesado de la papa nativa (Solanum jamesii) en el suroeste de Norteamérica',
      periodo: 'Períodos Basketmaker III a Pueblo III; sitios en Colorado, Arizona y Nuevo México',
      tipo: 'cultivo',
      vigencia: 'historica',
      detalle:
        'El análisis de 6.600 gránulos de almidón en 401 molinos de piedra de 14 sitios arqueológicos del suroeste de Norteamérica —North Creek Shelter, Long House (Mesa Verde), Pueblo Bonito (Chaco Canyon) y Point of Pines— confirma que Solanum jamesii fue procesado fuera de su rango natural de distribución. Los resultados demuestran un transporte de larga distancia intencional y el manejo agronómico de esta especie, antes documentado únicamente por tradición oral de pueblos tribales del suroeste, y sugieren que la papa nativa fue una planta cultivada de importancia antes del contacto europeo.',
      fuentes: [
        { label: 'Louderback & Wilson (2026) — Ancient use and long-distance transport of the Four Corners Potato (Solanum jamesii), PLOS ONE', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12822961/' },
      ],
    },
  ],
  bosque_coniferas_pacifico_noroeste: [
    {
      practica: 'Quemas selectivas de praderas de camas y wapato',
      periodo: 'Documentada por relevamientos de 1853 y 1855; de origen anterior',
      tipo: 'fuego',
      vigencia: 'historica',
      detalle:
        'Los relevamientos históricos del bajo Columbia registran quemas de praderas para sostener raíces comestibles como camas y wapato, además de bayas y bellotas. El fuego mantenía claros soleados dentro de una región de rápida expansión forestal y facilitaba tanto la cosecha como el hábitat de animales de caza.',
      fuentes: [
        { label: 'National Park Service — The Cultural Landscape of Fort Vancouver: Indian Country, pre-1824', url: 'https://www.nps.gov/articles/fovaclrindiancountry.htm' },
      ],
    },
    {
      practica: 'Gestion indigena de salmon del Pacifico mediante weirs y cuotas de apertura nocturna',
      periodo: 'Precontacto hasta siglo XIX; sintetizado en revision cientifica de 2021',
      tipo: 'recoleccion',
      vigencia: 'historica',
      detalle:
        'Atlas et al. (2021) sintetizan los sistemas indigenas de gestion del salmon del Pacifico (Oncorhynchus spp.) en rios del noroeste, documentando el uso de weirs —estructuras de madera que canalizaban el salmon hacia trampas— con reglas de gobernanza que obligaban a abrir el paso nocturno para que parte del cardumen alcanzara los frezaderos aguas arriba. Este sistema multi-tribal produjo rendimientos resilientes durante milenios y los autores proponen retomarlo como base para la gestion contemporanea del salmon en cuencas del noroeste del Pacifico que hoy enfrentan colapsos poblacionales.',
      fuentes: [
        { label: 'Atlas et al. (2021) — Indigenous Systems of Management for Culturally and Ecologically Resilient Pacific Salmon, BioScience 71(2)', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7882363/' },
      ],
    },
  ],
  chaparral_californiano: [
    {
      practica: 'Quema frecuente para sostener pastizales y cosechas de semillas',
      periodo: 'Anterior al contacto europeo, documentada en testimonios tempranos; sin fecha inicial firme',
      tipo: 'fuego',
      vigencia: 'historica',
      detalle:
        'Los relatos tempranos de la costa de California describen quemas frecuentes en mosaicos de pastizal y matorral para mejorar la cosecha de semillas y controlar el avance del arbustal. En un ambiente de verano seco, el manejo buscaba conservar claros productivos, pero no debe confundirse con quemar chaparral maduro fuera de condiciones culturales y técnicas específicas.',
      fuentes: [
        { label: 'National Park Service — Fire Ecology: Fire History, Point Reyes National Seashore', url: 'https://www.nps.gov/pore/learn/nature/wildlandfire_fireecology_firehistory.htm' },
      ],
    },
  ],
  taiga_borde_agricola: [
    {
      practica: 'Quema de baja intensidad para favorecer arándanos',
      periodo: 'Durante siglos; reintroducida mediante quemas culturales desde 2017',
      tipo: 'fuego',
      vigencia: 'en_uso',
      detalle:
        'La documentación de Apostle Islands registra quemas de baja intensidad para abrir el sotobosque y aumentar la producción de arándanos. En el borde boreal, donde el cierre leñoso reduce las plantas de luz, el fuego dirigido conserva parches abiertos; el parque volvió a aplicarlo con naciones y organismos tribales. La fuente atribuye esas quemas a las comunidades ojibwe de la zona y dice que sostuvieron la cosecha de la isla Stockton durante siglos.',
      fuentes: [
        { label: 'National Park Service — Stockton Island Prescribed Burn Restores Cultural Landscapes', url: 'https://www.nps.gov/articles/000/stockton-island-prescribed-burn-restores-cultural-landscapes.htm' },
      ],
    },
    {
      practica: 'Produccion de azucar de arce en el iskigamizigan (sugarbush) por los Anishinaabe',
      periodo: 'Precontacto hasta el presente; practica activa con revitalizacion documentada',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'El Servicio de Parques documenta el iskigamizigan —el campamento de produccion de azucar de arce en la lengua ojibwe— como practica central de los Anishinaabe en el borde agricola boreal. En primavera, las comunidades migraban a los bosques de acer saccharum para sangrar los arboles, recolectar la savia y procesarla mediante ebullicion en recipientes de abedul o, tras el contacto europeo, en ollas de hierro. El azucar resultante funcionaba como conservante, condimento y bien de intercambio, y el campamento era un espacio de transmision intergeneracional de conocimiento y renovacion cultural.',
      fuentes: [
        { label: 'NPS — Iskigamizigan: The Sugarbush', url: 'https://www.nps.gov/articles/000/iskigamizigan-sugarbush.htm' },
      ],
    },
  ],

  // ── Altiplano mexicano ────────────────────────────────────────────────────────
  matorral_xerofilo_altiplano_mexicano: [
    {
      practica: 'Metepantle con terrazas, agaves y captación de agua',
      periodo: 'En uso desde hace más de 3.000 años',
      tipo: 'suelo',
      vigencia: 'en_uso',
      detalle:
        'El sistema documentado en Tlaxcala dispone maíz, agave, frijol, calabaza y plantas silvestres en terrazas. Los muros y setos vivos frenan la escorrentía, retienen suelo y humedad, mientras jagüeyes y canales de infiltración guardan agua: una respuesta integrada a pendientes erosionables y sequía.',
      fuentes: [
        { label: 'FAO SIPAM — Metepantle Ancestral Agricultural System in the Mountainous Zones of Tlaxcala', url: 'https://www.fao.org/giahs/giahs-around-the-world/mexico-meteplante/en' },
      ],
    },
    {
      practica: 'Manejo y domesticación de Agave americana para pulque y alimento',
      periodo: 'Desde el período prehispánico; diversificación morfológica documentada en entrevistas contemporáneas',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'El Agave americana es manejado en México para extraer savia y producir pulque, y sus tallos han sido alimento desde tiempos prehistóricos. Entrevistas a manejadores a lo largo del rango de distribución revelan que los patrones de uso y selección humana influyen en la variación morfológica y la diversificación en subespecies y variedades. El cultivo combina tolerancia a la sequía con un sistema de aprovechamiento que se adapta a gradientes ecológicos y culturales distintos.',
      fuentes: [
        { label: 'Casas et al. (2025) — Use, management and domestication of Agave americana in Mexico, J Ethnobiol Ethnomed', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13625399/' },
      ],
    },
  ],
  altiplano_mexicano_matorral: [
    {
      practica: 'Metepantle: mosaico de terrazas con agave y milpa',
      periodo: 'Desde hace más de 3.000 años; vigente y reconocido como SIPAM en 2025',
      tipo: 'suelo',
      vigencia: 'en_uso',
      detalle:
        'La FAO atribuye al conocimiento nahua de las familias agrícolas de Tlaxcala un mosaico en terrazas que combina maíz, agave, frijol, calabaza y plantas silvestres. La fuente documenta continuidad, conservación de semillas y biodiversidad de tierras áridas, pero no proporciona dimensiones ni una receta técnica universal. Para un predio del altiplano, el antecedente útil es la diversificación espacial de la ladera con especies perennes y anuales, no la copia de una terraza sin diagnóstico local.',
      fuentes: [
        { label: 'FAO (2025) — Metepantle: Sistema agrícola ancestral en las zonas montañosas de Tlaxcala, SIPAM', url: 'https://www.fao.org/giahs/around-the-world/detail/mexico-tlaxcala-system/es' },
      ],
    },
    {
      practica: 'Recolección de escamoles (huevos de Liometopum apiculatum) por los Hñähñu del Valle del Mezquital',
      periodo: 'Práctica documentada en el Valle del Mezquital de Hidalgo; artículo publicado en 2018',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'Los Hñähñu del Valle del Mezquital (Hidalgo) recolectan escamoles —larvas y pupas de la hormiga Liometopum apiculatum— en nidos subterráneos cerca de raíces de maguey y mezquite durante los meses de marzo a mayo. Ramos-Elorduy y colaboradores (2018) documentaron en la Revista Mexicana de Biodiversidad las épocas, los instrumentos y el conocimiento de qué nidos explotar y cuáles respetar para no agotar la colonia. La fuente registra el calendario y los criterios de selección; no establece una cuota de extracción sostenible por nido ni por hectárea para otros pisos altitudinales.',
      fuentes: [
        { label: 'Ramos-Elorduy et al. (2018) — Conocimiento local sobre Liometopum apiculatum (Hym.: Formicidae) en Hidalgo, Revista Mexicana de Biodiversidad 89', url: 'https://www.redalyc.org/journal/339/33957918005/html/' },
      ],
    },
  ],

  // ── Caribe ────────────────────────────────────────────────────────────────────
  bosque_humedo_tropical_caribeno: [
    {
      practica: 'Conucos elevados con policultivo de raíces',
      periodo: 'Época precolombina; documentada por europeos desde fines del siglo XV',
      tipo: 'suelo',
      vigencia: 'historica',
      detalle:
        'Las fuentes históricas y agronómicas describen montículos de cultivo con yuca y otros tubérculos combinados con maíz, calabaza y legumbres. Elevar la cama mejora drenaje y retención de agua, mientras cobertura e intercultivo reducen erosión bajo lluvias tropicales intensas. La fuente describe a los taínos como la sociedad agrícola precolombina que desarrolló este sistema de ladera en el Caribe.',
      fuentes: [
        { label: 'Winter et al. (2017) — Agronomic Challenges and Opportunities for Smallholder Terrace Agriculture, Frontiers in Plant Science', url: 'https://www.frontiersin.org/journals/plant-science/articles/10.3389/fpls.2017.00331/full' },
      ],
    },
    {
      practica: 'Parcelas de provision (provision grounds) con panapen en jardines forestales mixtos',
      periodo: 'Siglos XVIII-XIX, vigente',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'Comunidades rurales de Jamaica, Trinidad y Tobago, San Vicente y San Cristobal y Nieves cultivan el panapen (Artocarpus altilis) en provision grounds —sistemas mixtos de jardin forestal originados en la epoca de esclavitud— integrado como sombreador de cacao, rompeviento y bordura. Se documentan 51 nombres vernaculos y cuatro sistemas de produccion: bordura (35 %), huerto domestico (34 %), policultivo (29 %) y monocultura (2 %). El 68 % cultiva para consumo propio y redistribucion comunitaria, manteniendo redes de reciprocidad caracteristicas del bosque humedo caribeno.',
      fuentes: [
        { label: 'Daley et al. (2022) — Folk nomenclature and traditional knowledge of breadfruit diversity in four Anglophone Caribbean countries. J Ethnobiology Ethnomedicine 18:65', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9650817/' },
      ],
    },
  ],
  matorral_seco_caribeno: [
    {
      practica: 'Conuco como cama elevada de cultivo',
      periodo: 'Desde época precolombina hasta, al menos, el siglo XVIII en La Española',
      tipo: 'suelo',
      vigencia: 'historica',
      detalle:
        'La reconstrucción histórica de La Española describe el conuco precolombino y sigue su registro hasta el siglo XVIII. El montículo concentra suelo fértil y residuos, mejora infiltración sin dejar raíces anegadas y permite policultivo; esas funciones son relevantes tanto frente a aguaceros breves como a estaciones secas.',
      fuentes: [
        { label: 'Orioli, L. (2022) — Il Conuco: una pratica colturale pre-colombiana, Rivista di Storia dell\'Agricoltura', url: 'https://www.storiaagricoltura.it/articoli/alla-ricerca-del-contributo-americano-alla-costituzione-della-nostra-agricoltura-il-conuco-una-prati/2167' },
      ],
    },
    {
      practica: 'Extraccion artesanal de sal en la salina costera de Pampatar, isla Margarita',
      periodo: 'Colonial - siglo XX (cierre 1994)',
      tipo: 'recoleccion',
      vigencia: 'historica',
      detalle:
        'Pobladores de Pampatar (municipio Maneiro, isla Margarita, Nueva Esparta, Venezuela) extraian sal de la salina costera de manera artesanal: se sacaba con las manos, la totuma y el saco de sisal, y la molian con palos y piedra de moler. Once informantes de 60 a 90 anos documentan el proceso como actividad comunal central hasta mediados del siglo XX. ENSAL regulo la actividad desde 1969 y el cierre definitivo de la extraccion artesanal ocurrio en 1994.',
      fuentes: [
        { label: 'Revista Procesos Historicos (2016) — Salina de Pampatar: Reminiscencias. Venezuela 15(30)', url: 'https://ve.scielo.org/scielo.php?script=sci_arttext&pid=S1010-29142016000200007' },
      ],
    },
  ],

  // ── Europa y Macaronesia ──────────────────────────────────────────────────────
  mediterraneo_europeo: [
    {
      practica: 'Terrazas de piedra seca con captación de lluvia',
      periodo: 'Durante casi mil años en la costa de Amalfi',
      tipo: 'suelo',
      vigencia: 'en_uso',
      detalle:
        'El sistema de Amalfi transforma laderas abruptas en bancales estrechos para limoneros, olivos y vid. Los muros de piedra seca retienen suelo, absorben y encauzan lluvias torrenciales y estabilizan pendientes; las pérgolas moderan la exposición sobre una costa con poco terreno llano.',
      fuentes: [
        { label: 'FAO — The Amalfi Lemon and its layered resilient landscape', url: 'https://www.fao.org/newsroom/story/the-amalfi-lemon-and-its-layered-resilient-landscape/en' },
      ],
    },
    {
      practica: 'Dehesa agrosilvopastoril: rotación de ganado mixto bajo encinas y alcornoques',
      periodo: 'Sistema documentado en 114 fincas de Córdoba, España; publicado en 2018',
      tipo: 'ganaderia',
      vigencia: 'en_uso',
      detalle:
        'Maroto-Molina y colaboradores (2018) analizaron 114 fincas de dehesa en Córdoba y encontraron que el sistema combina ganado vacuno, ovino y porcino ibérico bajo un dosel de encinas y alcornoques, con apareamiento estacional ajustado al ciclo de la bellota y al ritmo de regeneración del estrato herbáceo. La rotación de potreros y el manejo diferenciado por especie animal permiten aprovechar el estrato arbolado, el pasto y el fruto sin degradar ninguno de los tres. La diversidad de especies ganaderas distribuye la presión de pastoreo y reduce riesgo frente a fluctuaciones del mercado o del clima.',
      fuentes: [
        { label: 'Maroto-Molina et al. (2018) — Análisis de los sistemas ganaderos de dehesa, Rev. Mexicana de Ciencias Pecuarias 9(4):811-833', url: 'https://www.scielo.org.mx/scielo.php?script=sci_arttext&pid=S2007-11242018000400811' },
      ],
    },
    {
      practica: 'Olivicultura en terrazas de piedra seca en la cuenca mediterranea: el sistema de bancales del Priorat catalan',
      periodo: 'Practica documentada en el Priorat, Cataluna, con terrazas medievales activas; publicado en 2025',
      tipo: 'suelo',
      vigencia: 'en_uso',
      detalle:
        'Dellapiana y colaboradores (2025) documentaron el sistema de bancales de piedra seca del Priorat catalan, donde el olivar y la vid se cultivan sobre terrazas construidas con muros de piedra caliza sin mortero. Los muros retienen suelo, regulan la escorrentia y mantienen la humedad en un clima semiarido de pendientes abruptas; el estudio cuantifica la relacion entre la densidad de bancales, la erosion del suelo y el contenido de materia organica, y documenta que el conocimiento tecnico de construccion y mantenimiento de los muros es transmitido por cuadrillas especializadas de constructores locales llamados "margers". La fuente identifica el abandono de los bancales como la principal causa de erosion y perdida de suelo en el Priorat y argumenta por la continuidad de la practica como servicio ecosistemico en la cuenca mediterranea.',
      fuentes: [
        { label: 'Dellapiana et al. (2025) — Dry stone wall terraces in Mediterranean olive groves: soil erosion and organic matter, PLOS ONE (PubMed Central)', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11856615/' },
      ],
    },
  ],
  alpino_montano_europeo: [
    {
      practica: 'Ganadería alpina en tres pisos y conservación de heno',
      periodo: 'Durante siglos; vigente',
      tipo: 'ganaderia',
      vigencia: 'en_uso',
      detalle:
        'La fuente SIPAM documenta el traslado estacional del ganado entre valle, pasto intermedio y pasto alto, junto con el secado de heno para el invierno. El movimiento sigue el rebrote altitudinal y evita exigir a un solo potrero todo el año; el heno resuelve el período frío sin vegetación.',
      fuentes: [
        { label: 'FAO SIPAM — Traditional Hay Milk Farming in the Austrian Alpine Arc', url: 'https://www.fao.org/giahs/giahs-around-the-world/austria-traditional-hay-milk-farming-system/en' },
      ],
    },
    {
      practica: 'Recolección estacional de plantas medicinales silvestres en el Alto Adigio',
      periodo: 'Práctica documentada como vigente en 2022 en comunidades del Alto Adigio (Tirol del Sur)',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'Petelka y colaboradores (2022) documentaron la recolección estacional de plantas medicinales en el Alto Adigio: Arnica montana, Sambucus nigra, flores de tilo y otras especies del piso alpino. El sistema incluye permisos municipales de cosecha, protocolos que limitan la cantidad extraída por unidad de superficie y transmisión intergeneracional del conocimiento sobre épocas, altitudes y técnicas de secado. El estudio identifica que la continuidad de la práctica depende tanto del acceso legal al territorio como del mantenimiento de la estructura de pasto alpino abierto que alberga las plantas.',
      fuentes: [
        { label: 'Petelka et al. (2022) — Seasonal harvesting of wild medicinal plants in the Alps, Ecology and Society 27(4):14', url: 'https://ecologyandsociety.org/vol27/iss4/art14/' },
      ],
    },
    {
      practica: 'Siega manual de praderas de montana en los Alpes europeos: corte tardio para conservar biodiversidad de plantas',
      periodo: 'Practica multicentenaria documentada como vigente en praderas alpinas; publicado en 2019',
      tipo: 'suelo',
      vigencia: 'en_uso',
      detalle:
        'Hussain y colaboradores (2019) documentaron la siega manual tardfa de praderas en los Alpes como practica de manejo que mantiene alta diversidad de plantas vasculares: el corte se realiza una o dos veces al ano, despues de que las especies de floracion tardfa completan su ciclo reproductivo, lo que permite la resiembra natural y evita la homogeneizacion floristica que produce la siega mecanizada temprana. El estudio compara praderas bajo siega tradicional con praderas abandonadas o segadas precozmente, y documenta que la continuidad de la practica manual requiere mano de obra dispuesta a trabajar en pendientes que impiden el uso de maquinaria. La fuente identifica la siega tardia como el mecanismo central que explica la excepcionalmente alta diversidad botanica de las praderas alpinas europeas.',
      fuentes: [
        { label: 'Hussain et al. (2019) — Traditional management maintains high plant diversity in alpine meadows, PLOS ONE (PubMed Central)', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6802121/' },
      ],
    },
  ],
  macaronesia: [
    {
      practica: 'Levadas por gravedad para riego de laderas',
      periodo: 'Desde el primer cuarto del siglo XV',
      tipo: 'agua',
      vigencia: 'en_uso',
      detalle:
        'El registro histórico de Madeira fecha las levadas desde los primeros asentamientos portugueses. Las acequias captan agua de sectores húmedos y la conducen por gravedad a laderas agrícolas más secas; así desacoplan el cultivo de la distribución muy desigual de lluvia y alimentaron primero caña de azúcar y luego viña y otros cultivos.',
      fuentes: [
        { label: 'UNESCO World Heritage Centre — Levadas of Madeira Island', url: 'https://whc.unesco.org/en/tentativelists/6230/' },
      ],
    },
    {
      practica: 'Viticultura en hoyos volcánicos con zocos en La Geria, Lanzarote',
      periodo: 'Desarrollada desde el siglo XVIII tras las erupciones de 1730-1736; vigente',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'En La Geria, los agricultores excavaron a mano hoyos cónicos en la lapilli volcánica (picón), plantaron una cepa en el fondo y levantaron un semicírculo de piedra seca (zoco) para protegerla del viento. La capa de ceniza volcánica actúa como mulch que captura la humedad nocturna y la libera lentamente hacia las raíces, sin riego artificial; el sistema permitió cultivar vid en uno de los territorios más áridos de Europa. FAO lo documentó como práctica productiva activa con reconocimiento patrimonial.',
      fuentes: [
        { label: "FAO Newsroom — Lanzarote's volcanic miracle: farming under ash and stone (2025)", url: 'https://www.fao.org/newsroom/story/lanzarotes-volcanic-miracle/en' },
      ],
    },
    {
      practica: 'Agricultura Amazigh en Canarias: cultivo en gavias, nateros y enarenados en Gran Canaria y Fuerteventura',
      periodo: 'Sistema preeuropeo de origen guanche (Amazigh) con continuidad hasta el presente; publicado en 2023',
      tipo: 'agua',
      vigencia: 'en_uso',
      detalle:
        'Morales y colaboradores (2023) documentaron el sistema agricola de origen Amazigh (guanche) en las islas de Gran Canaria y Fuerteventura: gavias son parcelas encajonadas en el fondo de barrancos que atrapan la escorrentia de lluvias torrenciales y la acumulan para cultivos de secano; nateros son terrazas en laderas bajas que detienen el agua de escurrimiento; y enarenados son parcelas cubiertas con arena o picot volcanico que actua como mulch para reducir la evapotranspiracion. El estudio documenta que los tres sistemas se desarrollaron antes de la conquista castellana del siglo XV y que algunos permanecen activos, mantenidos por agricultores que conservan el conocimiento tecnico de diseno y mantenimiento de la infraestructura hidraulica tradicional canaria.',
      fuentes: [
        { label: 'Morales et al. (2023) — Pre-European Amazigh agricultural water harvesting systems in the Canary Islands, PLOS ONE (PubMed Central)', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12881054/' },
      ],
    },
  ],

  // ── Argentina y Cono Sur ──────────────────────────────────────────────────────
  selva_paranaense: [
    {
      practica: 'Extracción de yerba mate de yerbales naturales',
      periodo: 'Hasta fines del siglo XIX; luego retrocedió frente a la explotación comercial y el cultivo',
      tipo: 'recoleccion',
      vigencia: 'en_retroceso',
      detalle:
        'El estudio histórico de Misiones documenta la cosecha extractiva en yerbales naturales bajo la cobertura de la selva hasta fines del siglo XIX, antes del pasaje a plantaciones. Para el diseño predial, el antecedente útil es mantener el estrato arbóreo y aprovechar la yerba dentro del rodal, porque la fuente contrasta los menores efectos de esa modalidad con la transformación causada por el cultivo intensivo posterior.',
      fuentes: [
        { label: 'Gallero (2019) — Cambios y permanencias en la producción de yerba mate, HALAC / CONICET-UNaM', url: 'https://www.halacsolcha.org/index.php/halac/article/download/341/353/822' },
      ],
    },
    {
      practica: 'Extracción en yerbales nativos del monte misionero',
      periodo: 'Fase extractiva 1926-1953',
      tipo: 'recoleccion',
      vigencia: 'historica',
      detalle:
        'Rodríguez (2015) reconstruye la etapa de extracción de yerba mate en yerbales naturales de Misiones entre 1926 y 1953, antes de que la colonización y la industria reorganizaran la producción. La selva generaba renta extractiva sin necesidad de desforestar; el antecedente orienta a conservar el dosel misionero y aprovechar la yerba dentro del monte en vez de convertir el predio en una plantación a pleno sol.',
      fuentes: [
        { label: 'Rodríguez (2015) — Estado y producción: la actividad yerbatera en el territorio nacional de Misiones (1926-1953), Folia Histórica del Nordeste 23', url: 'https://www.scielo.org.ar/scielo.php?script=sci_arttext&pid=S0325-82382015000100003' },
      ],
    },
    {
      practica: 'Zapecado, raído y barbacuá: beneficio de la yerba mate en el monte',
      periodo: 'Desde el período extractivo hasta principios del siglo XX',
      tipo: 'recoleccion',
      vigencia: 'historica',
      detalle:
        'Florez Pérez (2025) describe las tres etapas del beneficio de la yerba mate realizadas en el propio monte misionero: el zapecado al fuego para fijar la hoja recién cosechada, el raído para reducir su volumen, y el secado final en la barbacuá sobre fuego lento. El proceso completo en el lugar de cosecha permitía trasladar un producto estabilizado; la infraestructura de beneficio dentro del monte hacía rentable la selva como unidad productiva sin necesidad de trasladar la hoja verde a una planta industrial.',
      fuentes: [
        { label: 'Florez Pérez (2025) — El trabajo infantil en la cosecha de yerba mate en Misiones. De la extracción en los yerbales nativos a la actualidad, Trabajo y Sociedad 26(45)', url: 'https://www.scielo.org.ar/scielo.php?script=sci_arttext&pid=S1514-68712025000200010' },
      ],
    },
  ],
  chaco_seco: [
    {
      practica: 'Ganadería de monte en bosque nativo',
      periodo: 'Durante décadas; documentada por INTA en 2015',
      tipo: 'ganaderia',
      vigencia: 'en_uso',
      detalle:
        'INTA define esta modalidad como el pastoreo y ramoneo de animales dentro del bosque nativo del Parque Chaqueño, simultáneo al uso de abras y cañadas. En el diseño del predio, conservar un mosaico de monte y claros aporta ramoneo, frutos, sombra y refugio; la carga debe ajustarse al forraje disponible y a la categoría legal del bosque para que el aprovechamiento no se convierta en degradación.',
      fuentes: [
        { label: 'INTA (2015) — Problemáticas de la innovación en la ganadería bovina de la provincia de Chaco', url: 'https://repositorio.inta.gob.ar/bitstream/handle/20.500.12123/1874/INTA_CICPES_InstdeEconomia_Ondo_Misi_S_Problematicas_innovacion_ganaderia_bovina_Chaco.pdf?isAllowed=y&sequence=2' },
      ],
    },
    {
      practica: 'Recolección y molienda del algarrobo (Prosopis flexuosa)',
      periodo: 'Holoceno tardío; documentado arqueológicamente en el noroeste árido',
      tipo: 'recoleccion',
      vigencia: 'en_retroceso',
      detalle:
        'Llano et al. (2012) analizan fitolitos y residuos en artefactos de molienda del Holoceno tardío en el noroeste árido argentino y muestran que Prosopis flexuosa fue un recurso central: sus frutos se molían en morteros para obtener harina con la que se preparaban patay y anapa. El algarrobo concentra calorías, proteínas y azúcares sin requerir cultivo ni riego; para el diseño del predio, mantener algarrobales evita la dependencia hídrica del huerto y ofrece cosecha en los años más secos, cuando otros cultivos fallan.',
      fuentes: [
        { label: 'Llano et al. (2012) — Arqueología experimental y valoración nutricional del fruto de algarrobo (Prosopis flexuosa), Intersecciones en Antropología 13(2)', url: 'https://www.scielo.org.ar/scielo.php?script=sci_arttext&pid=S1850-373X2012000200015' },
      ],
    },
    {
      practica: 'Elaboración de arrope y aloja de chañar (Geoffroea decorticans)',
      periodo: 'Práctica viva documentada en comunidades del noroeste árido',
      tipo: 'recoleccion',
      vigencia: 'en_retroceso',
      detalle:
        'Saur Palmieri, Trillo y López (2019) documentan en comunidades del noroeste árido el procesamiento del chañar: los frutos maduros se hierven para obtener arrope, un jarabe denso de alto valor calórico que se conserva por meses; la fermentación controlada del mismo mosto produce aloja. La doble cadena de procesamiento transforma un recurso estacional en un producto almacenable, relevante para predios con suelos salino-alcalinos donde el chañar prospera sin riego y otras especies no producen.',
      fuentes: [
        { label: 'Saur Palmieri, Trillo y López (2019) — Rasgos diagnósticos en frutos y residuos secos de la cocción de chañar (Geoffroea decorticans, Fabaceae) para identificar prácticas poscolecta, Intersecciones en Antropología 20(2)', url: 'https://www.scielo.org.ar/scielo.php?script=sci_arttext&pid=S1850-373X2019000200167' },
      ],
    },
  ],
  monte: [
    {
      practica: 'Ramblones y represas para captar lluvias torrenciales',
      periodo: 'Práctica histórica de los pobladores locales; la guía no fija una fecha inicial',
      tipo: 'agua',
      vigencia: 'en_uso',
      detalle:
        'La guía registra que los pobladores locales construyen reservorios de tierra en bajos arcillosos o limosos y conducen hacia ellos el escurrimiento mediante zanjas o bordos. El sistema concentra tormentas breves para disponer de agua de abrevadero durante la estación seca; requiere separar el ganado del borde, controlar la contaminación y retirar sedimentos para prolongar su vida útil.',
      fuentes: [
        { label: 'Secretaría de Ambiente y Desarrollo Sustentable / WOCAT — Guía de buenas prácticas, Región Nuevo Cuyo', url: 'https://wocat.net/documents/939/NUEVO_CUYO_Gu%C3%ADas_buenas_pr%C3%A1cticas.pdf' },
      ],
    },
    {
      practica: 'Cosecha y procesamiento de algarrobo para alimento, bebida y construcción',
      periodo: 'Documentado en comunidades del Monte; práctica anterior al registro bibliográfico',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'Alvarez y Villagra (2010) sintetizan el rol de Prosopis flexuosa en el Monte: las vainas se consumen frescas o secas, se muelen para obtener harina y patay, se fermentan para preparar chicha o aloja, y se usan con fines medicinales; la madera abastece leña y construcción. Para un predio en zona árida, conservar al menos un rodal de algarrobo implica tener disponible una fuente diversificada de alimentación, forraje y materiales sin necesidad de irrigación adicional.',
      fuentes: [
        { label: 'Alvarez y Villagra (2010) — Prosopis flexuosa (Fabaceae, Mimosoideae): una especie clave para los habitantes del Monte árido argentino, Kurtziana 35(1)', url: 'https://www.scielo.org.ar/scielo.php?script=sci_arttext&pid=S1852-59622010000100005' },
      ],
    },
    {
      practica: 'Elaboración de patay y harina de algarroba en comunidades del Monte',
      periodo: 'Documentado en comunidades del Monte árido hacia 2018; práctica anterior al registro',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'Moreno, Torres y Campos (2018) registran en comunidades del Monte la recolección de vainas maduras de algarroba para secarlas, molerlas en mortero y producir harina o patay. El patay se amasa con agua, se moldea y se hornea sin fermentar; la harina tiene usos directos en comidas y bebidas. El estudio identifica al algarrobo como la especie de mayor multifuncionalidad en el paisaje de los entrevistados, lo que orienta a diseñar el predio con núcleos de Prosopis productores en lugar de tratarlos como maleza.',
      fuentes: [
        { label: 'Moreno, Torres y Campos (2018) — Usos actuales del algarrobo en comunidades del Monte árido argentino, Etnobiología 16(3)', url: 'https://ri.conicet.gov.ar/handle/11336/92631' },
      ],
    },
  ],
  espinal: [
    {
      practica: 'Quema controlada con descanso y ajuste de carga',
      periodo: 'En uso como estrategia contemporánea de recuperación; la fuente no fija una fecha inicial',
      tipo: 'fuego',
      vigencia: 'en_uso',
      detalle:
        'El estudio sobre pastizales semiáridos con caldén propone quemas controladas combinadas con cargas animales conservadoras y control del pastoreo, sólo cuando las precipitaciones permiten la recuperación. La secuencia busca revertir fachinales, pajonales o peladales y recuperar forraje sin volver a sobreexplotar la vegetación ni dejar el suelo expuesto.',
      fuentes: [
        { label: 'CERZOS-CONICET — Estrategias para la recuperación y el manejo de pastizales naturales degradados de la región central argentina', url: 'https://bahiablanca.conicet.gov.ar/boletin/boletin29/indexd279.html?Itemid=154&id=101&option=com_content&view=article' },
      ],
    },
    {
      practica: 'Cosecha y fermentación de algarroba y frutas silvestres por los Ranqueles',
      periodo: 'Siglo XIX; documentado en fuentes históricas y etnobotánicas',
      tipo: 'recoleccion',
      vigencia: 'historica',
      detalle:
        'Musaubach y Plos (2015) reconstruyen a partir de fuentes históricas del siglo XIX el uso alimentario de la flora nativa por los Ranqueles en el Espinal: de las distintas algarrobas "hacen chichas, restregándolas en agua tibia"; el chañar se usa para bebidas y el piquillín se seca para conservar durante el invierno. La diversidad de fuentes silvestres distribuye el riesgo estacional; el trabajo documenta una lógica de aprovechamiento multiespecies que orienta la composición de cortinas y bosques en galería dentro del predio.',
      fuentes: [
        { label: 'Musaubach y Plos (2015) — Plantas silvestres comestibles utilizadas por los Ranqueles del siglo XIX en el Espinal argentino, Comechingonia 19(2)', url: 'https://www.scielo.org.ar/scielo.php?script=sci_arttext&pid=S1851-00272015000200011' },
      ],
    },
    {
      practica: 'Aprovechamiento forestal y cinegético del caldenar por los Ranqueles',
      periodo: 'Siglos XVIII y XIX; documentado en registros históricos y dendrocronología',
      tipo: 'recoleccion',
      vigencia: 'historica',
      detalle:
        'Tapia y Dussart (2013) reconstruyen el uso del caldenar pampeano por los Ranqueles combinando registros históricos de 1742 a 1879 con series dendrocronológicas de Prosopis caldenia. La reconstrucción muestra cómo la tala selectiva para madera y leña se superpuso con circuitos de caza mayor; los anillos de crecimiento permiten identificar años de mayor perturbación. Para el diseño predial el trabajo provee una línea de base del caldenar y evidencia de que su manejo selectivo precedió por mucho a la ganadería extensiva actual.',
      fuentes: [
        { label: 'Tapia y Dussart (2013) — Reconstrucción del uso del caldenar por los Ranqueles mediante dendrocronología e historia (1742-1879), Revista del Museo de La Plata Sec. Antropología 13(87)', url: 'https://publicaciones.fcnym.unlp.edu.ar/rmlp/article/view/2232' },
      ],
    },
  ],
  pampa: [
    {
      practica: 'Descanso agrícola temporal con pastoreo vacuno',
      periodo: 'Usada hasta aproximadamente 1975; luego retrocedió ante la agricultura continua',
      tipo: 'suelo',
      vigencia: 'en_retroceso',
      detalle:
        'CONICET registra que, después de varios años consecutivos de cultivo, se dejaba temporalmente la tierra para pastoreo vacuno con el fin de recuperar productividad. Para un predio, el antecedente propone interrumpir la agricultura continua con una fase pastoril; la fuente señala que esta rotación perdió terreno desde la década de 1970 por el uso creciente de fertilizantes.',
      fuentes: [
        { label: 'CONICET (2015) — Fertilidad y productividad en el suelo pampeano: pasado, presente y futuro', url: 'https://www.conicet.gov.ar/fertilidad-y-productividad-en-el-suelo-pampeano-pasado-presente-y-futuro/' },
      ],
    },
    {
      practica: 'Captura de ganado cimarrón mediante estructuras de piedra en Tandilia',
      periodo: 'Período posthispánico; documentado arqueológicamente en Tandilia',
      tipo: 'ganaderia',
      vigencia: 'historica',
      detalle:
        'Pedrotta (2016) documenta en el Sistema de Tandilia los sitios Cerro Guacho I y II, estructuras de piedra interpretadas como instalaciones de captura de ganado cimarrón por grupos indígenas durante el período posthispánico. La disposición de los muros sugiere que el rodeo utilizaba el relieve natural como barrera complementaria y no requería grandes inversiones en infraestructura fija. Para un predio de la Pampa, el hallazgo ilustra el aprovechamiento de la topografía como herramienta de manejo animal sin insumos externos.',
      fuentes: [
        { label: 'Pedrotta (2016) — El uso del espacio en el Sistema de Tandilia durante el período posthispánico, Revista Arqueología 22(2)', url: 'https://sedici.unlp.edu.ar/handle/10915/102946' },
      ],
    },
    {
      practica: 'Uso de plantas silvestres para preparados rituales y medicinales por comunidades Mapuche-Rankulche de la pampa',
      periodo: 'Registrado en 2018 en comunidades Mapuche-Rankulche del centro bonaerense',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'Musaubach, Di Biase y Beron (2018) documentaron 41 taxones utilizados por comunidades Mapuche-Rankulche en la region pampeana central, incluyendo plantas silvestres para preparados ceremoniales, medicinales y alimenticios recolectadas en pastizales naturales, talares y bordes de lagunas. El estudio registra que el conocimiento de que recolectar, cuando y como procesar cada especie se transmite dentro de la comunidad como parte de la identidad territorial Mapuche-Rankulche, y que las plantas silvestres son parte activa de practicas vigentes, no reliquias de un pasado extinguido. La fuente identifica la dependencia de la practica respecto de la conservacion de parches de vegetacion nativa en la matriz agricola pampeana.',
      fuentes: [
        { label: 'Musaubach, Di Biase y Beron (2018) — Plantas silvestres en el uso cotidiano de comunidades Mapuche-Rankulche, Quinto Sol 22(3)', url: 'https://www.redalyc.org/journal/231/23155953010/html/' },
      ],
    },
  ],
  yungas: [
    {
      practica: 'Huertos pircados y molinos de agua',
      periodo: 'Desde finales del siglo XVIII',
      tipo: 'cultivo',
      vigencia: 'historica',
      detalle:
        'Parques Nacionales registra en Los Toldos vestigios de huertos delimitados por pircas, corrales y molinos de agua surgidos con la expansión agrícola-ganadera de fines del siglo XVIII. En un predio de montaña, la pirca permite ordenar y proteger el espacio cultivado, mientras el molino aprovecha el desnivel y el caudal local para transformar la cosecha sin trasladarla fuera del valle.',
      fuentes: [
        { label: 'Administración de Parques Nacionales — Patrimonio cultural de la Reserva Nacional El Nogalar de Los Toldos', url: 'https://www.argentina.gob.ar/parquesnacionales/region-noroeste/reserva-nacional-el-nogalar-de-los-toldos/patrimonio-cultural' },
      ],
    },
    {
      practica: 'Agricultura multifuncional por pisos altitudinales en la cuenca del río Zenta',
      periodo: 'Documentada hacia 2005; sin fecha inicial determinada en la fuente',
      tipo: 'cultivo',
      vigencia: 'en_retroceso',
      detalle:
        'Hilgert y Gilg (2005) registran en la cuenca del río Zenta, Salta, que las familias combinaban pequeñas parcelas en distintos pisos altitudinales con recolección de plantas silvestres, ganadería menor y elaboración de productos derivados. La lógica de pisos distribuye el riesgo climático entre ambientes con distintos regímenes de lluvia y helada; la fuente orienta a tratar cada piso como un sector de producción diferenciado en vez de replicar el mismo cultivo en toda la pendiente.',
      fuentes: [
        { label: 'Hilgert y Gilg (2005) — Traditional andean agriculture and changing processes in the Zenta River basin, Salta, northwestern Argentina, Darwiniana 43(1-4): 30-43', url: 'https://www.scielo.org.ar/scielo.php?script=sci_arttext&pid=S0011-67932005000100003' },
      ],
    },
    {
      practica: 'Conservación in situ de variedades criollas de maíz en Caspalá, Jujuy',
      periodo: 'Documentada hacia 2013; práctica activa en familias de la quebrada de Zenta',
      tipo: 'cultivo',
      vigencia: 'en_retroceso',
      detalle:
        'Ramos, Hilgert y Lambaré (2013) documentan en Caspalá la conservación activa de más de diez variedades criollas de maíz mantenidas por familias que seleccionan semilla propia cada temporada. La diversidad intraespecífica reduce la vulnerabilidad ante heladas, granizo y sequía porque distintas variedades toleran distintos momentos de siembra y condiciones de suelo; el estudio muestra que esa variabilidad no se mantiene sola: depende de la decisión anual de sembrar al menos una planta de cada tipo y guardar la semilla con criterios propios.',
      fuentes: [
        { label: 'Ramos, Hilgert y Lambaré (2013) — Agricultura tradicional y riqueza de maíces (Zea mays). Estudio de Caso en Caspalá, Bol. Soc. Arg. Botánica 48(3-4)', url: 'https://www.scielo.org.ar/scielo.php?pid=S1851-23722013000300022&script=sci_arttext' },
      ],
    },
  ],
  puna_altoandino: [
    {
      practica: 'Veranada y pastoreo concentrado en vegas',
      periodo: 'Siglos XIX y XX; la práctica todavía se desarrolla en la provincia de San Juan',
      tipo: 'ganaderia',
      vigencia: 'en_uso',
      detalle:
        'Parques Nacionales registra que San Guillermo funcionó como lugar de veranada y corredor de ganado hacia Chile durante los siglos XIX y XX, y señala que la práctica continúa en San Juan. La movilidad estacional concentra el pastoreo en vegas con agua y pastizales durante el viaje, evitando depender de la matriz altoandina mucho más seca; el trazado predial debe proteger esos humedales de altura frente a cargas excesivas.',
      fuentes: [
        { label: 'Administración de Parques Nacionales — Patrimonio cultural del Parque Nacional San Guillermo', url: 'https://www.argentina.gob.ar/node/439347' },
      ],
    },
    {
      practica: 'Terrazas y andenes de cultivo prehispánicos en Moreta, Puna de Jujuy',
      periodo: 'Prehispánico; documentado arqueológicamente en Angiorama et al. (2019)',
      tipo: 'suelo',
      vigencia: 'historica',
      detalle:
        'Angiorama et al. (2019) relevan en Moreta un sistema de terrazas de cultivo construidas con muros de piedra sobre laderas y quebradas laterales, articulado con estructuras de almacenamiento y caminos. Los andenes retienen suelo, capturan humedad y prolongan la temporada productiva al moderar la temperatura nocturna; la fuente documenta su abandono y discute las condiciones sociales que hacían posible su construcción y mantenimiento, un dato relevante para dimensionar el esfuerzo colectivo que requeriría cualquier rehabilitación a escala predial.',
      fuentes: [
        { label: 'Angiorama et al. (2019) — Historia ocupacional y prácticas productivas en Moreta (Puna de Jujuy, Argentina) durante tiempos prehispánicos y coloniales, Relaciones 44(1)', url: 'https://www.scielo.org.ar/scielo.php?script=sci_arttext&pid=S1852-14792019000100001' },
      ],
    },
    {
      practica: 'Cultivo de quinoa, maíz y poroto en la puna meridional argentina',
      periodo: 'Prehispánico; documentado en el registro arqueobotánico regional',
      tipo: 'cultivo',
      vigencia: 'historica',
      detalle:
        'Rodríguez (2013) reconstruye el conjunto de especies cultivadas en la puna meridional a partir del registro arqueobotánico: quinoa, maíz y poroto aparecen combinados con variedades adaptadas a la corta temporada libre de heladas. La combinación de leguminosa fijadora de nitrógeno, cereal y pseudocereal producidos en el mismo espacio reduce la necesidad de insumos externos y cubre distintos requerimientos nutricionales; la fuente muestra que esa diversidad de especies tenía respaldo material en la puna mucho antes de la conquista.',
      fuentes: [
        { label: 'Rodríguez (2013) — Los grupos humanos y las plantas en la Puna meridional argentina: arqueobotánica de Antofagasta de la Sierra, Intersecciones en Antropología 14(2)', url: 'https://www.scielo.org.ar/scielo.php?script=sci_arttext&pid=S1850-373X2013000200003' },
      ],
    },
  ],
  estepa_patagonica: [
    {
      practica: 'Puestos de veranada en mesetas',
      periodo: 'A lo largo del siglo XX',
      tipo: 'ganaderia',
      vigencia: 'historica',
      detalle:
        'Parques Nacionales documenta puestos ganaderos de veranada instalados sobre la Meseta del Lago Buenos Aires a lo largo del siglo XX, mientras los cascos de estancia quedaban al pie o en sus estribaciones. La separación espacial permite llevar la hacienda a los pastos estivales de altura y reservar otros sectores para el resto del año, una lógica útil para distribuir la presión de pastoreo en ambientes de oferta muy estacional.',
      fuentes: [
        { label: 'Administración de Parques Nacionales — Patrimonio cultural del Parque Nacional Patagonia', url: 'https://www.argentina.gob.ar/parquesnacionales/patagonia-austral/parque-nacional-patagonia/patrimonio-cultural' },
      ],
    },
    {
      practica: 'Estrategias colectivas de caza del guanaco en Fuego-Patagonia',
      periodo: 'Prehispánico hasta el siglo XX; documentado en registro arqueológico y etnográfico',
      tipo: 'recoleccion',
      vigencia: 'historica',
      detalle:
        'Borrero (2013) analiza las estrategias de caza del guanaco en Fuego-Patagonia a partir del registro arqueológico: coordinación de grupos de cazadores con conocimiento del terreno y de los patrones estacionales de movimiento de las tropillas. El artículo cuestiona al mismo tiempo la interpretación de ciertos sitios como matanzas masivas en un único evento, señalando que el registro óseo se explicaría mejor como la acumulación de episodios reiterados; la fuente vale tanto por lo que documenta sobre las estrategias colectivas como por la cautela que impone sobre rendimientos de caza supuestos. Para el diseño predial, el antecedente orienta a tratar al guanaco como un recurso de largo plazo que demanda manejo territorial, no explotación puntual.',
      fuentes: [
        { label: 'Borrero (2013) — Estrategias de caza en Fuego-Patagonia, Comechingonia 17(1)', url: 'https://www.scielo.org.ar/scielo.php?script=sci_arttext&pid=S1851-00272013000100003' },
      ],
    },
    {
      practica: 'Procesamiento de cuero de guanaco y confección de quillangos',
      periodo: 'Documentado en comunidades mapuche-tehuelche del noroeste patagónico hacia 2018',
      tipo: 'recoleccion',
      vigencia: 'en_retroceso',
      detalle:
        'Fernández y Guillermo (2018) documentan entre mujeres mapuche-tehuelche el procesamiento del cuero de guanaco para confeccionar quillangos: el cuero fresco se estira, raspa y soba hasta lograr el espesor uniforme necesario para el cosido, luego se tiñe con tinturas vegetales. El quillango concentra el conocimiento sobre el animal, los materiales locales y la tecnología de costura en un producto de alta durabilidad; la fuente describe una cadena completa que convierte un subproducto de la caza en un bien de alta durabilidad sin insumos externos.',
      fuentes: [
        { label: 'Fernández y Guillermo (2018) — Saberes, prácticas y cultura material de las mujeres indígenas patagónicas: la vestimenta como diacrítico identitario, La Aljaba 22(2)', url: 'https://www.scielo.org.ar/scielo.php?script=sci_arttext&pid=S1669-57042018000200003' },
      ],
    },
  ],
  bosque_andino_patagonico: [
    {
      practica: 'Piñoneo y recolección de plantas comestibles y medicinales',
      periodo: 'En uso al momento del registro de Parques Nacionales; sin fecha inicial determinada',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'Parques Nacionales incluye el piñoneo y la recolección de plantas comestibles y medicinales entre las prácticas que pobladores del Parque Nacional Lanín mantienen y transmiten; también sitúa la cosmovisión del Pueblo Mapuche dentro de ese patrimonio vivo. Para el diseño predial, esto orienta a conservar araucarias y parches de vegetación útil como áreas permanentes de recolección, con acceso estacional y regeneración protegida en lugar de reemplazarlos por una sola producción.',
      fuentes: [
        { label: 'Administración de Parques Nacionales — Patrimonio cultural del Parque Nacional Lanín', url: 'https://www.argentina.gob.ar/parquesnacionales/regionpatagonia/parque-nacional-lanin/patrimonio-cultural' },
      ],
    },
    {
      practica: 'Cosecha Mapuche del piñón con prácticas de regeneración (Araucaria araucana)',
      periodo: 'Documentado hacia 2020 en comunidades mapuche del norte de la Patagonia; en retroceso',
      tipo: 'recoleccion',
      vigencia: 'en_retroceso',
      detalle:
        'Canale y Ladio (2020) documentan entre familias Mapuche técnicas de recolección del piñón de Araucaria araucana que favorecen la regeneración: se cosechan piñas maduras del suelo, se respetan araucarias productoras clave y se mantienen prácticas que los entrevistados reconocen como "quedando en desuso". El trabajo identifica una brecha entre saberes tradicionales de bajo impacto y prácticas de cosecha más intensivas, y orienta a conservar araucarias madre y franjas de regeneración libre de pisoteo.',
      fuentes: [
        { label: 'Canale y Ladio (2020) — Cosecha del piñón y prácticas Mapuche de manejo de Araucaria araucana, Gaia Scientia 14(1)', url: 'https://periodicos.ufpb.br/index.php/gaia/article/view/47620' },
      ],
    },
    {
      practica: 'Farmacopea vegetal Mapuche en el bosque andino-patagónico',
      periodo: 'Documentado en comunidades mapuche de Patagonia austral hacia 2017',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'Bernal Ochoa, Colares y Consolini (2017) relevaron 49 especies medicinales usadas por comunidades Mapuche en Patagonia austral, entre ellas Fuchsia magellanica, Berberis microphylla y Acaena pinnatifida, con indicaciones para afecciones respiratorias, digestivas y de piel. La farmacopea se apoya en plantas del bosque nativo y del ecotono con la estepa; su integración al diseño predial implica conservar parches de vegetación heterogénea con acceso regular y sin extracción masiva para sostener la disponibilidad de las especies clave.',
      fuentes: [
        { label: 'Bernal Ochoa, Colares y Consolini (2017) — Plantas medicinales usadas por comunidades mapuche en Patagonia austral, Revista Farmacéutica 159(1)', url: 'https://sedici.unlp.edu.ar/handle/10915/151230' },
      ],
    },
  ],
  campos_uruguayos: [
    {
      practica: 'Ganadería sobre campo natural con carga ajustada',
      periodo: 'Desde hace más de 400 años; vigente',
      tipo: 'ganaderia',
      vigencia: 'en_uso',
      detalle:
        'El MGAP documenta más de cuatro siglos de producción animal sustentada en pasturas naturales y presenta como variable central ajustar la carga a la producción de forraje del campo. A escala predial, calcular la dotación, dejar remanente y mover racionalmente el ganado permite acompañar la variación estacional del pasto, conservar diversidad y evitar que el uso continuo derive en sobrepastoreo.',
      fuentes: [
        { label: 'MGAP, Udelar, INIA e Instituto Plan Agropecuario — Producción animal sostenible en pastoreo sobre campo natural', url: 'https://www.gub.uy/ministerio-ganaderia-agricultura-pesca/sites/ministerio-ganaderia-agricultura-pesca/files/documentos/publicaciones/Producci%C3%B3n%20animal%20sostenible%20en%20pastoreo%20sobre%20campo%20natural.pdf' },
      ],
    },
    {
      practica: 'Rodeos y expediciones de captura de ganado cimarrón (Guaraní, misiones jesuíticas)',
      periodo: 'Siglo XVII; documentado en registros misionales de Yapeyú',
      tipo: 'ganaderia',
      vigencia: 'historica',
      detalle:
        'Moraes (2020) reconstruye a partir de registros misionales las expediciones guaraní de captura de ganado cimarrón desde Yapeyú en la cuenca del río Uruguay: partidas de cuarenta o cincuenta hombres con cinco caballos cada uno salían a los llanos y realizaban rodeos diarios para que el ganado no se dispersara. La escala del esfuerzo —cientos de personas coordinadas en ciclos estacionales— muestra una gestión territorial activa del campo natural que precedió en décadas al sistema estanciero colonial.',
      fuentes: [
        { label: 'Moraes (2020) — Ganadería guaraní en las misiones jesuíticas del río Uruguay (siglo XVII), Mundo Agrario 21(46)', url: 'https://www.scielo.org.ar/scielo.php?pid=S1515-59942020000100132&script=sci_arttext&tlng=es' },
      ],
    },
    {
      practica: 'Construccion de cerritos de campo (montecillos artificiales) en la cuenca del litoral uruguayo-riograndense',
      periodo: 'Aproximadamente 5000 anos antes del presente hasta ca. 500 d.C.; periodo Formativo de la cultura Goya-Malabrigo',
      tipo: 'suelo',
      vigencia: 'historica',
      detalle:
        'Gianotti y Bonomo (2013) documentaron la construccion de cerritos —montecillos artificiales de tierra de hasta tres metros de altura sobre la planicie inundable del litoral uruguayo-riograndense— como practica deliberada de manejo del paisaje: los montecillos funcionaron como superficie habitable y productiva por sobre el nivel de inundacion estacional, concentrando sedimento fertil, humus y material organico, y estructurando el campo natural en unidades con drenaje diferencial. El analisis comparativo con estructuras similares de Paraguay, Bolivia, Colombia y Venezuela, y la evidencia arqueologica de fauna, flora y artefactos, apunta a que la construccion y el mantenimiento de cerritos era un sistema activo de creacion de suelo cultivable en llanuras anegadizas, no solo un refugio.',
      fuentes: [
        { label: 'Gianotti y Bonomo (2013) — De montecillos a paisajes: procesos de formacion y transformacion del paisaje en las tierras bajas del Uruguay, Comechingonia 17(2)', url: 'https://www.scielo.org.ar/scielo.php?script=sci_arttext&pid=S1851-00272013000200006' },
      ],
    },
  ],
  chaco_humedo: [
    {
      practica: 'Quema prescripta de pastizales en agosto y septiembre',
      periodo: 'En uso; recomendada para agosto y septiembre, sin fecha inicial documentada',
      tipo: 'fuego',
      vigencia: 'en_uso',
      detalle:
        'El manual de INTA para Formosa y Chaco recomienda realizar la quema en agosto o septiembre y restringirla a años con lluvias normales o buenas, cuando la humedad del suelo reduce la severidad y favorece el rebrote. La práctica remueve material envejecido y recupera accesibilidad y calidad del forraje, pero debe planificarse con cortafuegos, descanso posterior y exclusión durante sequías.',
      fuentes: [
        { label: 'INTA EEA El Colorado (2024) — Manual de pastizales para la producción ganadera de Formosa y Chaco', url: 'https://repositorio.inta.gob.ar/bitstream/handle/20.500.12123/17406/INTA_CRChaco-Formosa_EEAElColorado_Miranda_FW_Manual_de_pastizales_para_la_producci%C3%B3n_ganadera.pdf?isAllowed=y&sequence=1' },
      ],
    },
    {
      practica: 'Circuitos estacionales de caza y recolección en monte y palmares (Qom, Formosa)',
      periodo: 'Documentado hacia 2014 en comunidades Qom de Formosa; práctica en retroceso',
      tipo: 'recoleccion',
      vigencia: 'en_retroceso',
      detalle:
        'Tola y Medrano (2014) documentan los circuitos estacionales de los Qom en el Chaco húmedo de Formosa: la movilidad entre el monte y los palmares permitía cazar, pescar y recolectar según la época del año, con regulaciones propias sobre el aprovechamiento de cada especie. La fuente señala que esos circuitos están en retroceso por la fragmentación del territorio; para el diseño predial, el patrón orienta a pensar la conectividad de parches y el calendario de uso en lugar de una producción fija concentrada.',
      fuentes: [
        { label: 'Tola y Medrano (2014) — Circuitos territoriales y regulación del aprovechamiento de recursos Qom en el Chaco húmedo de Formosa, Folia Histórica del Nordeste 22', url: 'https://www.scielo.org.ar/scielo.php?script=sci_arttext&pid=S0325-82382014000200011' },
      ],
    },
    {
      practica: 'Uso diversificado de flora nativa por los Toba (Qom) en el Chaco oriental',
      periodo: 'Documentado en comunidades Toba del Chaco oriental hacia 2009',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'Scarpa (2009) inventarió 179 taxones nativos usados por los Toba del Chaco oriental para alimentación, medicina y artesanía, identificando a este grupo como el de mayor diversidad de especies aprovechadas en la región chaqueña. La riqueza de usos documenta una relación densa con el ecosistema que no se reduce a pocas plantas dominantes; para el diseño predial orienta a preservar la heterogeneidad de estratos y la diversidad específica en lugar de simplificar la vegetación hacia unas pocas especies productivas.',
      fuentes: [
        { label: 'Scarpa (2009) — Flora medicinal y alimentaria de los Toba (Qom) del Chaco oriental argentino, Journal of Applied Botany and Food Quality 83(1)', url: 'https://ri.conicet.gov.ar/handle/11336/20350' },
      ],
    },
  ],
  humedales_parana_mesopotamia: [
    {
      practica: 'Pesca con arpones y redes, ahumado y conservación de pescado',
      periodo: 'Desde hace al menos 1.700 años',
      tipo: 'recoleccion',
      vigencia: 'historica',
      detalle:
        'Parques Nacionales atribuye a comunidades indígenas que habitaron el Paraná inferior desde hace al menos 1.700 años la pesca con arpones y redes, y señala que habrían ahumado y conservado pescado para el invierno. El conjunto vincula captura y almacenamiento: aprovechar la abundancia estacional del humedal y conservarla reduce la dependencia de pesca diaria cuando baja la disponibilidad.',
      fuentes: [
        { label: 'Administración de Parques Nacionales — Patrimonio cultural del Parque Nacional Ciervo de los Pantanos', url: 'https://www.argentina.gob.ar/parquesnacionales/centro/parque-nacional-ciervo-de-los-pantanos/patrimonio-cultural' },
      ],
    },
    {
      practica: 'Horticultura prehispánica en Los Tres Cerros, Delta del Paraná',
      periodo: 'Prehispánico; documentado arqueobotánicamente en Sánchez et al. (2013)',
      tipo: 'cultivo',
      vigencia: 'historica',
      detalle:
        'Sánchez et al. (2013) reportan en el sitio Los Tres Cerros evidencia fitolítica de procesamiento de tubérculos, palmeras y cucurbitáceas en contextos prehispánicos, lo que indica horticultura dentro o junto a los montículos de tierra. La combinación de pesca, recolección y cultivo en el mismo humedal reduce la presión sobre cualquiera de los recursos por separado; para el diseño predial en ambientes inundables, el dato orienta a integrar zonas elevadas para huertos con acceso directo al cuerpo de agua.',
      fuentes: [
        { label: 'Sánchez et al. (2013) — Primeros resultados sobre el uso prehispánico de los vegetales en el sitio arqueológico Los Tres Cerros 1 (Victoria, Entre Ríos, Argentina): análisis del registro biosilíceo, Darwiniana nueva serie 1(2)', url: 'https://www.scielo.org.ar/scielo.php?script=sci_arttext&pid=S0011-67932013000200002' },
      ],
    },
    {
      practica: 'Construcción de montículos (cerritos) como infraestructura productiva',
      periodo: 'Prehispánico; documentado en Gianotti y Bonomo (2013)',
      tipo: 'suelo',
      vigencia: 'historica',
      detalle:
        'Gianotti y Bonomo (2013) documentan para la cuenca del Plata que los montículos artificiales no eran solo sitios de habitación: en varios casos concentraban suelos mejorados, semillas y restos de plantas cultivadas, convirtiéndolos en infraestructura productiva levantada sobre el nivel de inundación. Construir tierra sobre tierra en un paisaje plano y anegadizo transforma la dinámica hídrica local: los cerritos retienen humedad en seco y escapan al agua en la crecida, creando el único suelo agrícola estable en ese ambiente.',
      fuentes: [
        { label: 'Gianotti y Bonomo (2013) — De montículos a paisajes: procesos de transformación y construcción de paisajes en el sur de la cuenca del Plata, Comechingonia 17(2)', url: 'https://www.scielo.org.ar/scielo.php?script=sci_arttext&pid=S1851-00272013000200006' },
      ],
    },
  ],

  // ── Chile central y desierto de Atacama ───────────────────────────────────────
  mediterraneo: [
    {
      practica: 'Red de acequias de la cultura Aconcagua',
      periodo: 'Prehispánico y documentado por escrito en 1558',
      tipo: 'agua',
      vigencia: 'historica',
      detalle:
        'Las poblaciones indígenas entre los ríos Aconcagua y Cachapoal derivaban agua desde vertientes y ríos por grandes canales, de los que salían acequias menores hacia asentamientos y tierras de cultivo. La estructura jerárquica de captación, conducción y reparto permite leer el relieve y organizar sectores de riego sin atribuir vigencia actual a las obras históricas.',
      fuentes: [
        { label: 'Biblioteca Nacional de Chile, Memoria Chilena — Sistemas de regadío de la cultura Aconcagua', url: 'https://www.memoriachilena.gob.cl/602/w3-article-93145.html' },
      ],
    },
    {
      practica: 'Recolección de plantas silvestres comestibles nativas de Chile central',
      periodo: 'Práctica con raíces en comunidades rurales e indígenas; documentada en revisión bibliográfica 2022',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'Una revisión sistemática documenta 330 especies nativas de Chile usadas como alimento silvestre, el 7,8 % de la flora nativa total del país, en 196 géneros y 84 familias. Las más representadas son Asteraceae (34 spp.), Cactaceae (21), Fabaceae (21) y Solanaceae (20). Los géneros con mayor número de comestibles son Solanum, Ribes, Berberis, Hypochaeris y Oxalis. El estudio distingue usos tradicionales de comunidades rurales e indígenas de usos modernos en gastronomía y mercados, y señala el potencial de estas especies como cultivos del futuro.',
      fuentes: [
        { label: 'León-Lobos & Díaz-Forestier (2022) — Patterns of Traditional and Modern Uses of Wild Edible Native Plants of Chile, Plants', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8953413/' },
      ],
    },
  ],
  desierto_costero: [
    {
      practica: 'Terrazas compartimentadas con riego de vertientes',
      periodo: 'Período Intermedio Tardío, ca. 950–1400 d.C., y período inca, ca. 1400–1536 d.C.',
      tipo: 'agua',
      vigencia: 'historica',
      detalle:
        'En el margen alto oriental del desierto de Atacama se compartimentaron terrazas para distribuir el agua escasa procedente principalmente de vertientes. La construcción incluyó despedrado y probable fertilización, creó horizontes antrópicos y conservó o mejoró la productividad del suelo durante siglos.',
      fuentes: [
        { label: 'Universidad de Chile — Soils in ancient irrigated agricultural terraces in the Atacama desert', url: 'https://repositorio.uchile.cl/handle/2250/183892' },
      ],
    },
    {
      practica: 'Modo de vida marítimo sostenido durante 10.000 años en la costa del desierto de Atacama',
      periodo: 'Desde aprox. 10.000 a.P. hasta 1450 d.C.; 288 individuos adultos en sitios del norte de Chile',
      tipo: 'recoleccion',
      vigencia: 'historica',
      detalle:
        'Un estudio bioarqueológico de 288 individuos adultos en sitios de la costa del desierto de Atacama norte documenta un modo de vida basado en pesca, caza de mamíferos marinos y recolección marítima mantenido durante 10.000 años. El análisis de lesiones por violencia interpersonal, isótopos de estroncio, arte rupestre, armamento y patrones de asentamiento muestra una sociedad con baja movilidad y fuerte vínculo territorial con el litoral árido. La persistencia de este sistema en un ambiente extremo evidencia una adaptación especializada y eficiente al ecosistema costero.',
      fuentes: [
        { label: 'Standen & Santoro (2023) — Violence in fishing, hunting, and gathering societies of the Atacama Desert coast, PLOS ONE', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10511140/' },
      ],
    },
  ],

  // ── Amazonia ──────────────────────────────────────────────────────────────────
  amazonia_noroccidental_tierra_firme: [
    {
      practica: 'Chakra amazónica multiestrato',
      periodo: 'Ancestral y vigente; reconocida por FAO en 2023',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'Comunidades Kichwa y Kijus de Napo mantienen chakras que combinan yuca, plátano, chonta, frutales, maderables, medicinales y cultivos comerciales junto a bosque primario, secundario y barbechos. El arreglo suele conservar al menos tres estratos de cobertura y sombra, por lo que sirve como referencia situada para diseñar policultivos amazónicos sin simplificar el bosque.',
      fuentes: [
        { label: 'FAO Agroforestry — The Amazonian Chakra in Napo, Ecuador', url: 'https://www.fao.org/agroforestry/fao%27s-work/faos-work/article-detail/the-amazonian-chakra--a-traditional-agroforestry-system-managed-by-indigenous-communities-in-napo-province--ecuador/' },
      ],
    },
    {
      practica: 'Pesca artesanal con conocimiento ecológico local (Kichwa, Siona, Cofán)',
      periodo: 'Práctica de larga historia; documentada mediante entrevistas a 53 pescadores en 2026',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'En siete comunidades del noroccidente amazónico ecuatoriano, pescadores Kichwa, Siona y Cofán identificaron rutas migratorias de peces, hábitats de desove y patrones de abundancia estacional que estructuran el calendario de pesca. Ese conocimiento ecológico local orienta la presión de pesca según el ciclo hidrológico y puede articularse con manejo predial para conservar quebradas, bosques de galería y acceso comunitario al agua.',
      fuentes: [
        { label: 'Ethnobiology and Conservation — Local Ecological Knowledge, Fishing Practices and Threats among Kichwa, Cofán and Siona Fishers in the Ecuadorian Amazon (2026)', url: 'https://ethnobioconservation.com/ebc/en/article/view/1099' },
      ],
    },
    {
      practica: 'Cosecha comunitaria de castaña por ribereños no indígenas en Roraima',
      periodo: 'Práctica documentada en Caroebe, Roraima, en 2023; transmitida desde la infancia',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'En Caroebe, Roraima, cosechadores rurales no indígenas —colindantes con territorios Wai Wai y Yanomami— organizan la recolección de castaña como trabajo colectivo e iniciático: la mayoría comenzó a participar en la infancia para ayudar a sus familias. El estudio de 2023 documenta el conocimiento ecológico local sobre cuándo y cómo cosechar sin dañar la regeneración del castañal, y la tensión creciente entre continuidad de la práctica y la presión comercial sobre los rodales.',
      fuentes: [
        { label: 'Souza, Oliveira et al. (2023) — Harvesting Bertholletia excelsa in a western Amazon rural community: local ecological knowledge and meaning to nut-crackers, Journal of Ethnobiology and Ethnomedicine 19: 61', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10724944/' },
      ],
    },
  ],
  amazonia_oriental_tierra_firme: [
    {
      practica: 'Formación de terra preta mediante cultivo con carbón',
      periodo: 'Entre hace 2500 y 500 años',
      tipo: 'suelo',
      vigencia: 'historica',
      detalle:
        'Poblaciones indígenas amazónicas cultivaron en claros parcialmente quemados y dejaron suelos oscuros con carbón vegetal persistente. La fuente presenta como probable, no demostrada, la creación intencional de terra preta; la lección verificable es su capacidad duradera de retener nutrientes en suelos tropicales pobres.',
      fuentes: [
        { label: 'Smithsonian Institution — Amazonia’s Terra Preta', url: 'https://forces.si.edu/soils/02_08_04.html' },
      ],
    },
    {
      practica: 'Cosecha y replante deliberado de castaña por el pueblo Kayapó',
      periodo: 'Documentado mediante entrevistas en aldeas Kayapó del sureste amazónico en 2009-2011; publicado en 2014',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'Las aldeas Kayapó del sureste amazónico combinan cosecha de baja intensidad con replante deliberado de semillas y plántulas de castaña a través de sus territorios. El estudio muestra que esa combinación de extracción y dispersión activa no reduce la densidad de adultos reproductores, e implica una forma de selección y enriquecimiento forestal que amplía la distribución de la especie en el paisaje y es transferible como estrategia de manejo silvopastoril no destructivo.',
      fuentes: [
        { label: 'Ribeiro, Jerozolimski et al. (2014) — Anthropogenic Landscape in Southeastern Amazonia: Contemporary Impacts of Low-Intensity Harvesting and Dispersal of Brazil Nuts by the Kayapó, PLoS ONE 9(7): e104271', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4100818/' },
      ],
    },
    {
      practica: 'Policultura agroforestal con fuego de baja intensidad en la cuenca del Tapajós',
      periodo: 'Documentada arqueobotánicamente en los últimos 4500 años en el sitio Serra do Maguari-1, Belterra (Pará)',
      tipo: 'cultivo',
      vigencia: 'historica',
      detalle:
        'En la meseta de Belterra sobre el Tapajós (Pará), la evidencia paleobotánica de 4500 años muestra policultura continua: alta cobertura arbórea, aumento de palmeras, presencia de cultivares y escasas herbáceas señalan ciclos de cultivo-barbecho corto con quema controlada de baja intensidad. El artículo argumenta que este sistema de agroforestería, y no el bosque primario ni la agricultura intensiva, fue la base de sedentarismo y crecimiento poblacional en el Amazonas oriental; es un antecedente de largo plazo compatible con la conservación del dosel arbóreo.',
      fuentes: [
        { label: 'Maezumi, Alves, Robinson et al. (2018) — The legacy of 4,500 years of polyculture agroforestry in the eastern Amazon, Nature Plants 4(8): 540-547', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6119467/' },
      ],
    },
  ],
  varzeas_igapos_amazonicos: [
    {
      practica: 'Pesca Cocamilla ajustada al pulso de inundación',
      periodo: 'Documentada en una comunidad tradicional a mediados de la década de 1970',
      tipo: 'recoleccion',
      vigencia: 'historica',
      detalle:
        'La comunidad Cocamilla estudiada en la llanura del Huallaga intensificaba la pesca durante aguas bajas, cuando los peces se concentraban, y reducía el esfuerzo durante la creciente. El calendario también se coordinaba con agricultura y caza; mujeres participaban en cosechas comunales y en el manejo de canoas, mostrando que el sistema productivo seguía el ciclo hidrológico completo.',
      fuentes: [
        { label: 'FAO — Management systems for riverine fisheries', url: 'https://www.fao.org/4/x6848e/X6848E06.HTM' },
      ],
    },
    {
      practica: 'Agricultura ribeirinha adaptativa ante inundaciones en la várzea del Solimões',
      periodo: 'Documentada en las reservas de Mamirauá y Amanã (Amazonas) en 2021',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'En las reservas de Mamirauá y Amanã (Amazonas), comunidades ribeirinhas distribuyen yuca, zapallo, poroto, banana, sandía y frutales nativos y exóticos entre parcelas pequeñas, huertos familiares, áreas comunales y bosques secundarios. El artículo documenta estrategias adaptativas frente a eventos climáticos extremos —inundaciones y sequías atípicas— y muestra que los productores redistribuyen los cultivos temporalmente según la fase hidrológica, ajustando dónde y cuánto producir sin abandonar la base productiva.',
      fuentes: [
        { label: 'Ávila, Clement, Junqueira, Ticktin y Steward (2021) — Adaptive management strategies of local communities in two Amazonian floodplain ecosystems in the face of extreme climate events, Journal of Ethnobiology 41(3): 409-426', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7612842/' },
      ],
    },
    {
      practica: 'Ingeniería hidráulica xinguano: trasmallos, lagunas y corrales de tortugas',
      periodo: 'Complejo documentado arqueológica y etnográficamente entre los Kuikuro del alto Xingu; publicado en 2007',
      tipo: 'agua',
      vigencia: 'en_retroceso',
      detalle:
        'En el alto Xingu (Mato Grosso), la sociedad Kuikuro administró lagunas estacionales modificadas con corrales de tortugas, almacenamiento subterráneo de manioc y trasmallos en canales. Los trasmallos siguieron en uso al momento de la publicación (2007); el resto del sistema hidráulico —lagunas artificiales y corrales— se había abandonado en gran medida durante el siglo XX. El artículo integra estas infraestructuras en un paisaje cultural del Xingu del período 800-1500 d.C. que articulaba agricultura, pesca y ganadería acuática en un mismo diseño territorial.',
      fuentes: [
        { label: 'Heckenberger, Russell, Toney y Schmidt (2007) — The legacy of cultural landscapes in the Brazilian Amazon: implications for biodiversity, Philosophical Transactions of the Royal Society B 362: 197-208', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2311456/' },
      ],
    },
  ],

  amazonia_suroccidental_tierra_firme: [
    {
      practica: 'Movimiento de tierra y jardines forestales Aquiry',
      periodo: 'Desde hace más de 2500 años; geoglifos fechados entre 600 a.C. y 850 d.C.',
      tipo: 'suelo',
      vigencia: 'historica',
      detalle:
        'En Acre y Amazonas, las comunidades constructoras de geoglifos Aquiry levantaron recintos, zanjas, terraplenes y caminos vinculados con el manejo del suelo, el agua y jardines forestales. La persistencia de castaña y palmeras domesticadas o semidomesticadas alrededor de las obras muestra que el diseño productivo y la estructura forestal formaban un mismo paisaje gestionado.',
      fuentes: [
        { label: 'Nature — Over 20,000 precolonial earthworks in Southwest Amazonia', url: 'https://www.nature.com/articles/s41586-026-10835-7' },
      ],
    },
    {
      practica: 'Cultivo temprano de manioc y zapallo con formación de tierra negra antrópica en el alto Madeira',
      periodo: 'Evidencia arqueobotánica del Holoceno temprano y medio (~9000-3000 AP) en Teotônio, Rondônia',
      tipo: 'suelo',
      vigencia: 'historica',
      detalle:
        'En el sitio Teotônio sobre el río Madeira (Rondônia), el registro arqueobotánico del Holoceno temprano y medio muestra domesticados como manioc y zapallo, frutos como pequiá y guayaba, y una de las secuencias más antiguas de tierra negra antrópica documentadas en la Amazonia. El artículo sostiene que el suroeste amazónico fue un centro temprano independiente de domesticación de plantas; para el diseño predial, la tierra negra antrópica es un antecedente verificado de enmienda con carbón vegetal para retener nutrientes en suelos tropicales de baja fertilidad.',
      fuentes: [
        { label: 'Watling, Shock, Mongeló, Almeida, Kater, De Oliveira y Neves (2018) — Direct archaeological evidence for Southwestern Amazonia as an early plant domestication and food production centre, PLoS ONE 13(7): e0199868', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6059402/' },
      ],
    },
    {
      practica: 'Manejo de plantas alimenticias por los Huni Kuĩ (Kaxinawá) en el bajo río Jordão, Acre',
      periodo: 'Documentado en tres comunidades de la TI Kaxinawá do Baixo Rio Jordão; publicado en 2023',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'En la TI Kaxinawá do Baixo Rio Jordão (Acre), el pueblo Huni Kuĩ maneja 89 especies vegetales alimenticias nativas —60% dentro de sistemas de producción activa— combinando huertos familiares, agroforestales, rozas y capoeiras. La categoría más frecuente son las plantas semisilvestres: individuos que germinan espontáneamente junto a sendas o en áreas perturbadas y son cuidados o trasplantados, generando un continuo entre lo silvestre y lo cultivado que define el manejo Huni Kuĩ del territorio.',
      fuentes: [
        { label: 'Pilnik, Argentim, Kinupp, Haverroth y Ming (2023) — Traditional botanical knowledge: food plants from the Huni Kuĩ indigenous people, Acre, western Brazilian Amazon, Rodriguésia 74: e00482021', url: 'https://www.scielo.br/j/rod/a/pQ8rtZgnG9SLwB6KsPf3Pyg/?format=html&lang=en&ilang=en' },
      ],
    },
  ],
  // ── Andes tropicales ──────────────────────────────────────────────────────────
  bosques_montanos_andes_norte: [
    {
      practica: 'Chakras andinas por pisos climáticos y custodia de semillas',
      periodo: 'Práctica Kichwa sostenida durante siglos y vigente en 2026',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'En Cotacachi, mujeres Kichwa conservan y seleccionan semillas nativas y distribuyen una media de 25 cultivos entre pisos de 2500 a 3400 metros y sus microclimas. La combinación de diversidad, selección de semilla y ubicación altitudinal sostiene alimentación, medicina, forraje e ingresos y ofrece una pauta de diseño adaptativo frente a sequías y heladas.',
      fuentes: [
        { label: 'FAO — Secrets of the Andean chakras', url: 'https://www.fao.org/newsroom/story/secrets-of-the-andean-chakras/' },
      ],
    },
    {
      practica: 'Huertos caseros pluriestrato en los Andes colombianos',
      periodo: 'Práctica campesina tradicional; registrada en 13 veredas de Nariño en 2017',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'En el municipio de Ancuya, Nariño, los huertos domésticos albergan hasta 142 especies de árboles, arbustos y cultivos alimenticios y medicinales distribuidos en varios estratos. Estos sistemas conservan semillas locales, diversifican la dieta, proveen materiales y medicina, y mantienen el conocimiento de manejo de especies asociadas; ofrecen un modelo de alta diversidad adaptado a predios de montaña sin requerir insumos externos.',
      fuentes: [
        { label: 'Montenegro et al. (2017) — Home gardens agrobiodiversity in the Colombian Andes, Revista de Ciencias Agrícolas Vol. 34 No. 1', url: 'https://revistas.udenar.edu.co/index.php/rfacia/article/view/3418' },
      ],
    },
    {
      practica: 'Recolección y preparación de plantas medicinales en comunidades andinas de Nariño, Colombia',
      periodo: 'Documentado en Genoy, municipio de Pasto, Nariño, Colombia, hacia 2012',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'Angulo, Rosero y González Insuasti (2012) documentaron en el corregimiento de Genoy, a 2700 m s. n. m. en las laderas del volcán Galeras, un sistema vivo de conocimiento botánico: los pobladores identificaron 80 especies medicinales —nativas y exóticas— y describieron sus formas de preparación (infusiones, cataplasmas, baños) y las afecciones que atienden. El estudio distingue entre sabedores formales y conocimiento doméstico difundido, y constata que las plantas se recolectan en parches de bosque secundario, bordes y huertos caseros. Para el diseño predial en bosques montanos andinos, la fuente orienta a identificar qué franjas de vegetación y qué especies cumplen esa función local antes de definir qué se conserva o replanta.',
      fuentes: [
        { label: 'Angulo, Rosero y González Insuasti (2012) — Estudio etnobotánico de plantas medicinales en Genoy, municipio de Pasto, Revista Universidad y Salud 14(2)', url: 'https://revistas.udenar.edu.co/index.php/usalud/article/view/1277' },
      ],
    },
  ],
  valles_secos_interandinos: [
    {
      practica: 'Riego por kanis siguiendo curvas de nivel',
      periodo: 'Técnica ancestral andina aún practicada y documentada en 2016',
      tipo: 'agua',
      vigencia: 'en_uso',
      detalle:
        'En la comunidad de Jatichulaya, Charazani, se abren kanis o surcos de conducción adaptados a pendientes fuertes y alineados con las curvas de nivel. El reparto está a cargo de un Agente de Aguas y el trazado evita erosión, aunque la fuente destaca su elevada demanda de mano de obra.',
      fuentes: [
        { label: 'FAO AGRIS — La práctica de riegos ancestrales andinos: el riego por Kanis', url: 'https://agris.fao.org/search/en/providers/125077/records/67653b7bfccf879925c0e927' },
      ],
    },
    {
      practica: 'Andenes (terrazas de cultivo) en laderas andinas',
      periodo: 'Más de 5000 años; sistema declarado SIPAM por FAO en 2018',
      tipo: 'suelo',
      vigencia: 'en_uso',
      detalle:
        'En los valles secos interandinos, los andenes transforman laderas empinadas en superficies de cultivo horizontales que retienen suelo, almacenan humedad y regulan el escurrimiento. Cada terraza incluye un muro de piedra, un relleno estructurado en capas y un sistema de drenaje que canaliza el exceso sin erosionar el talud; en pendientes mayores al 30 % son la infraestructura fundamental del cultivo.',
      fuentes: [
        { label: 'FAO SIPAM — Andean Agriculture of Peru: terrazas andinas como herencia agrícola mundial', url: 'https://www.fao.org/giahs/giahs-around-the-world/peru-andean-agriculture/en/' },
      ],
    },
    {
      practica: 'Sistema turno de riego por turnos comunales en los valles secos interandinos de Bolivia',
      periodo: 'Practica viva documentada en comunidades indigenas de los valles secos de Bolivia; publicado en 2025',
      tipo: 'agua',
      vigencia: 'en_uso',
      detalle:
        'Potter y colaboradores (2025) documentaron el sistema turno de riego por turnos en comunidades indigenas de los valles secos interandinos de Bolivia: el agua de los rios y canales se distribuye en tandas fijas asignadas a cada familia en un calendario colectivo administrado por un autoridad de aguas elegida comunitariamente. El estudio analiza como el sistema articula derechos de agua, obligaciones de mantenimiento de la infraestructura de riego y normas de uso del suelo en un marco de gobernanza local que ha mantenido la practica por generaciones. Los autores documentan que la continuidad del turno depende de la legitimidad de la autoridad de aguas y de la capacidad de la comunidad para resolver disputas y sancionar incumplimientos, lo que lo convierte en una institucion socioecologica, no solo tecnica.',
      fuentes: [
        { label: 'Potter et al. (2025) — Turno water allocation systems in Andean dry valleys of Bolivia, Frontiers in Sustainable Food Systems 9:1702404', url: 'https://www.frontiersin.org/journals/sustainable-food-systems/articles/10.3389/fsufs.2025.1702404/full' },
      ],
    },
  ],
  paramos_andinos: [
    {
      practica: 'Control comunitario del agua ligado al desarrollo agrícola',
      periodo: 'Al menos cuatro siglos hasta el registro de 2005',
      tipo: 'agua',
      vigencia: 'en_uso',
      detalle:
        'En Santa Rosa de Pilahuín, Ecuador, el desarrollo agrícola de páramo se organizó durante cuatro siglos junto con el control del agua. La referencia es útil para tratar captación, conducción, reparto y reglas colectivas como un solo sistema; no autoriza por sí sola nuevas obras en humedales de páramo protegidos.',
      fuentes: [
        { label: 'FAO AGRIS — Historical evolution of water control in an Andean community of Ecuador', url: 'https://agris.fao.org/search/en/providers/122439/records/6851663faab9439e79fca265' },
      ],
    },
    {
      practica: 'Conservación y selección de papas nativas (Solanum spp.)',
      periodo: 'Desde la domesticación andina hace ~8000 años; catálogo actualizado al 2020',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'El INIA del Perú registra más de 750 variedades de papa nativa y mantiene más de 3000 en evaluación. Las comunidades andinas seleccionaron estas variedades por tolerancia a heladas, sequías y distintas altitudes. La diversidad de formas, colores y comportamientos térmicos hace que la papa nativa sea tanto un banco genético productivo como una herramienta concreta de distribución del riesgo climático en predios de páramo y puna alta.',
      fuentes: [
        { label: 'INIA Perú — Nota de prensa: más de 750 variedades de papa nativa registradas (2020)', url: 'https://www.inia.gob.pe/2020-nota-071/' },
      ],
    },
    {
      practica: 'Pastoreo rotacional de llamas y alpacas en bofedales y pastizales de paramo en los Andes centrales del Peru',
      periodo: 'Practica ancestral; documentada en cuatro comunidades Quechua del altiplano peruano; publicado en 2017',
      tipo: 'ganaderia',
      vigencia: 'en_uso',
      detalle:
        'Struelens y colaboradores (2017) documentaron el sistema de pastoreo rotacional de camelidos (llamas y alpacas) en bofedales y pastizales de paramo en cuatro comunidades Quechua del altiplano peruano: las familias dividen el territorio comunal en sectores con diferentes tipos de vegetacion —bofedal, paja brava, cesped de puna— y rotan los animales siguiendo criterios de calidad forrajera y capacidad de recuperacion de cada tipo. El estudio cuantifica que el conocimiento tradicional de la rotacion y la identificacion de especies palatables guia las decisiones cotidianas de los pastores, y que la continuidad de la practica depende de mantener los derechos colectivos de acceso a los distintos pisos del paramo.',
      fuentes: [
        { label: 'Struelens et al. (2017) — Traditional management of Andean camelid herds in the Peruvian highlands, PLOS ONE 12(12): e0189897', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5724826/' },
      ],
    },
  ],
  puna_seca_central: [
    {
      practica: 'Ganadería camélida sobre bofedales',
      periodo: 'Más de 3000 años, desde tiempos prehispánicos hasta la actualidad',
      tipo: 'ganaderia',
      vigencia: 'en_uso',
      detalle:
        'Comunidades altoandinas crían llamas y alpacas y mantienen la cultura de la tama o rebaño, vinculando pastoreo, reproducción y cuidado de humedales. El diseño territorial debe proteger bofedales, distribuir la presión de pastoreo y conservar diversidad de razas, combinando saber tradicional con sanidad y monitoreo actuales.',
      fuentes: [
        { label: 'FAO y Ministerio de Agricultura de Chile — Ganadería camélida sostenible en el territorio altoandino', url: 'https://www.fao.org/americas/publications/enfoques/ganaderia-camelida/' },
      ],
    },
    {
      practica: 'Elaboración de chuño y moraya (liofilización natural a cielo abierto)',
      periodo: 'Técnica ancestral del altiplano sur de Perú y Bolivia; documentada en 2004',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'En el altiplano a más de 3800 m s. n. m., las comunidades someten la papa a unos cincuenta días que alternan noches con heladas de hasta -10 °C y días de sol intenso (junio-agosto). El congelamiento nocturno rompe las células y el sol deseca; el resultado es chuño negro o moraya/tunta blanca (lavada en agua corriente). La deshidratación permite almacenar el producto por décadas sin instalaciones especiales; su referencia principal es el terreno y el ciclo climático.',
      fuentes: [
        { label: 'LEISA — Chuño blanco, tunta o moraya: un proceso natural de conservación (Revista de Agroecología, vol. 20 n.° 3, 2004)', url: 'https://leisa-al.org/web/revista/volumen-20-numero-03/chuno-blanco-tunta-o-moraya-un-proceso-natural-de-conservacion/' },
      ],
    },
    {
      practica: 'Qochas (microreservorios de lluvia en la puna seca)',
      periodo: 'Tecnología ancestral; recuperada con apoyo del PACC Perú; documentada en 2019',
      tipo: 'agua',
      vigencia: 'en_retroceso',
      detalle:
        'En los departamentos de Cusco y Apurímac el programa PACC Perú recuperó 194 microreservorios —qochas— con capacidad total de 83 177 m³. Cada qocha es una depresión excavada que capta lluvia y escorrentía concentrada para abastecer ganado y cultivos en períodos secos. En la puna seca, donde el déficit hídrico es el principal limitante, el sistema puede multiplicarse con maquinaria liviana siguiendo la misma lógica de captación por microcuenca.',
      fuentes: [
        { label: 'MINAM Perú — Las qochas: sistemas de recargas de agua en microcuencas altoandinas', url: 'https://www.minam.gob.pe/glaciares/historia-inspiradoras/las-qochas-sistemas-de-recargas-de-agua-en-microcuencas-altoandinas/' },
      ],
    },
  ],

  // ── Caribe continental y Pacífico ecuatorial ──────────────────────────────────
  bosques_humedos_caribe_colombia_venezuela: [
    {
      practica: 'Policultivos de pancoger, frutales, maderables y artesanales',
      periodo: 'Registrados en 1999 e incorporados al plan de manejo de 2009',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'El plan de manejo de la Sierra Nevada de Santa Marta registra policultivos o cultivos mixtos con alimentos de autoconsumo, frutales, especies maderables y plantas artesanales. La mezcla de funciones reduce la dependencia de una sola cosecha y mantiene simultáneamente alimento, materiales y cobertura en predios de comunidades de la Sierra.',
      fuentes: [
        { label: 'Parques Nacionales Naturales de Colombia — Plan de manejo Sierra Nevada de Santa Marta', url: 'https://intranet.parquesnacionales.gov.co/wp-content/uploads/2016/05/SierraNevadaPM2009.pdf' },
      ],
    },
    {
      practica: 'Conuco venezolano como sistema de policultivo itinerante',
      periodo: 'Práctica multiétnica vigente; documentada en cinco grupos étnicos venezolanos en 2018',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'El conuco es el espacio productivo central de comunidades indígenas venezolanas de los bosques húmedos del Caribe y la Amazonia. Combina yuca amarga y dulce, plátano, ñame y múltiples especies útiles en un arreglo que imita la estratificación del bosque vecino. La fuente lo analiza dentro de un sistema agroalimentario que incluye pesca, caza y recolección, y que organiza los paisajes productivos de estos grupos con criterio territorial y no solo predial.',
      fuentes: [
        { label: 'Redalyc — Paisajes agroalimentarios: análisis de medios de vida de indígenas venezolanos (2018)', url: 'https://www.redalyc.org/journal/3761/376157736008/' },
      ],
    },
    {
      practica: 'Pesca artesanal con corrales, atarrayas y trampas en la Ciénaga Grande de Santa Marta',
      periodo: 'Documentado en comunidad pesquera de la Ciénaga Grande de Santa Marta, Colombia, hacia 2021',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'Carrillo Rada y Mendoza Curvelo (2021) analizan las implicaciones sociomateriales de las tecnologías pesqueras en una comunidad de la Ciénaga Grande de Santa Marta: corrales de madera y zarzo, atarrayas, chinchorros y trampas organizan el trabajo pesquero en función de la temporada de lluvia y la distribución del recurso en el estuario. El artículo muestra cómo las herramientas son también dispositivos de organización social y de conocimiento del cuerpo de agua, y documenta que su evolución material (de fibras vegetales al nailon) no alteró la lógica de distribución territorial de los sitios de pesca. Para el diseño predial en sistemas de humedal caribeño, el estudio ilustra el principio de ajustar el método a la heterogeneidad espacial del recurso en lugar de estandarizar la técnica.',
      fuentes: [
        { label: 'Carrillo Rada y Mendoza Curvelo (2021) — Implicaciones sociomateriales de las tecnologías pesqueras en la Ciénaga Grande de Santa Marta, Revista Jangwa Pana 20(2)', url: 'https://www.redalyc.org/journal/5880/588072311005/html/' },
      ],
    },
  ],
  bosques_secos_caribe_colombia_venezuela: [
    {
      practica: 'Canales y camellones de la Depresión Momposina',
      periodo: 'Siglo X a.C. a aproximadamente siglo X d.C.',
      tipo: 'agua',
      vigencia: 'historica',
      detalle:
        'Las sociedades prehispánicas del Bajo San Jorge y La Mojana construyeron una red extensa de canales y camellones para almacenar, drenar y distribuir el agua. El sistema acompañaba los ciclos naturales de inundación y sedimentación en vez de intentar eliminarlos, una referencia valiosa para zonificar cotas productivas y vías de excedencia.',
      fuentes: [
        { label: 'ICANH — Sistema Hidráulico Arqueológico del Bajo Río San Jorge y La Mojana', url: 'https://www.icanh.gov.co/sobre-nosotros/proyectos-estrategicos/sistema-hidraulico-arqueologico-del-bajo-rio-san-jorge-y-la-mojana' },
      ],
    },
    {
      practica: 'Jagüeyes (lagunas de captación de lluvia en bosque seco del Caribe)',
      periodo: 'Práctica tradicional vigente en la región; documentada en Sucre, Colombia, en 2017',
      tipo: 'agua',
      vigencia: 'en_uso',
      detalle:
        'En Montes de María, Sucre (Colombia), se identificaron más de 500 jagüeyes activos: excavaciones en campo o potreros que captan lluvia y escorrentía para abastecer ganado y cultivos durante la estación seca. La fuente documenta su uso sostenido y relaciona la eficiencia con la forma, la profundidad y la protección del talud; pueden replicarse con maquinaria liviana en cualquier finca del bosque seco del Caribe.',
      fuentes: [
        { label: 'De La Ossa V. et al. (2017) — Jagüeyes: alternativa sostenible para el manejo del agua en bosque seco tropical, Colombia Forestal', url: 'https://dialnet.unirioja.es/servlet/articulo?codigo=9423177' },
      ],
    },
    {
      practica: 'Agropaisajes con policultivos y plantas útiles en el bosque seco del Caribe colombiano',
      periodo: 'Documentado en agropaisajes del Caribe colombiano; publicado en 2026',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'Zuluaga Zuluaga (2026) realizó un estudio etnobotánico cuantitativo en agropaisajes del Caribe colombiano —incluyendo zonas de transición entre bosque seco tropical y vegetación secundaria— e identificó el rol de las plantas útiles en la conservación de remanentes de bosque seco. La investigación muestra que los paisajes de uso mixto con policultivos, huertos y corredores de vegetación nativa mantienen una proporción relevante de la flora regional, mientras que la simplificación hacia pastizales o monocultivos reduce drásticamente esa diversidad. Para el diseño predial en el bosque seco del Caribe, el estudio orienta a preservar franjas de vegetación heterogénea y a diversificar los sistemas productivos como condición para sostener la riqueza florística local.',
      fuentes: [
        { label: 'Zuluaga Zuluaga (2026) — Etnobotánica Cuantitativa en Agro-Paisajes del Caribe Colombiano: Implicaciones para la Conservación del Bosque Seco Tropical, RIAA 17(1)', url: 'https://dialnet.unirioja.es/servlet/articulo?codigo=10493027' },
      ],
    },
  ],
  montanas_caribe_norte: [
    {
      practica: 'Agricultura indígena distribuida en gradiente altitudinal',
      periodo: 'Sistema tradicional registrado oficialmente y vigente al momento de la publicación',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'En la Sierra Nevada de Santa Marta, poblados Kogui, Wiwa, Arhuaco y Kankuamo se enlazan con los ríos y distribuyen cultivos desde tierras bajas hasta páramos. En cotas bajas aparecen cacao, café, plátano y caña, mientras la papa ocupa alturas mayores; esta zonificación vertical vincula microclimas, agua y productos en un solo territorio.',
      fuentes: [
        { label: 'Parques Nacionales Naturales de Colombia — Comunidades de la Sierra Nevada de Santa Marta', url: 'https://old.parquesnacionales.gov.co/portal/es/ecoturismo/parques/region-caribe/parque-nacional-natural-sierra-nevada-de-santa-marta-2/comunidades/' },
      ],
    },
    {
      practica: 'Terrazas de cultivo escalonadas de la cultura Tairona',
      periodo: 'Período Nahuange, 200–900 d.C.; Período Tairona, 900–1600 d.C.',
      tipo: 'suelo',
      vigencia: 'historica',
      detalle:
        'La civilización Tairona de la Sierra Nevada construyó terrazas de cultivo escalonadas donde se sembraron maíz, yuca, aguacate, batatas, ñames, auyamas, ajíes y algodonales. Las terrazas formaban parte de una organización territorial con caminos de piedra y canales de drenaje; son todavía legibles en el paisaje de algunos sectores de la Sierra Nevada y documentan cómo se habilitó el cultivo en laderas empinadas del Caribe húmedo.',
      fuentes: [
        { label: 'Banrepcultural — Enciclopedia Tairona (Red Cultural del Banco de la República de Colombia)', url: 'https://enciclopedia.banrepcultural.org/index.php/Tairona' },
      ],
    },
    {
      practica: 'Etnobotánica medicinal Kogui en los pisos altitudinales de la Sierra Nevada de Santa Marta',
      periodo: 'Documentado con mamos Kogui en el Río Palomino, Sierra Nevada de Santa Marta, Colombia, en 2013',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'Carbonó-Delahoz y Dib-Diazgranados (2013) documentaron con mamos —sacerdotes y dirigentes espirituales— del pueblo Kogui en el Río Palomino 189 especies medicinales en 162 géneros y 77 familias, recorriendo distintos pisos climáticos desde la zona costera hasta el subpáramo. Los recorridos registraron preparaciones, partes usadas y tipo de dolencia atendida; el análisis cuantitativo permite ordenar las especies por índice de importancia cultural y muestra que el conocimiento más compartido entre informantes corresponde a especies de pisos intermedios con mayor accesibilidad. Para el diseño predial en montañas del Caribe norte, la fuente indica qué especies nativas concentran valor medicinal colectivo en cada piso altitudinal y qué tipo de parche de vegetación las alberga.',
      fuentes: [
        { label: 'Carbonó-Delahoz y Dib-Diazgranados (2013) — Plantas medicinales usadas por los Cogui en el Río Palomino, Sierra Nevada de Santa Marta, Caldasia 35(2)', url: 'https://revistas.unal.edu.co/index.php/cal/article/view/41206' },
      ],
    },
  ],
  bosques_secos_tumbes_ecuador_peru: [
    {
      practica: 'Cosecha de escorrentía en albarradas',
      periodo: 'Desde la cultura Valdivia, 2000–1500 a.C.; práctica reconocida por pobladores en 2019',
      tipo: 'agua',
      vigencia: 'en_uso',
      detalle:
        'En la península de Santa Elena, las albarradas almacenan agua de lluvia y escorrentía para atravesar la estación seca. Entrevistas a adultos mayores la identificaron como el saber ancestral más reconocido; su adopción actual requiere calcular cuenca aportante, vertedero y seguridad de la presa según la normativa local.',
      fuentes: [
        { label: 'Revista Amazónica Ciencia y Tecnología — Saberes ancestrales agropecuarios en la Península de Santa Elena', url: 'https://revistas.uea.edu.ec/index.php/racyt/article/download/107/272?inline=1' },
      ],
    },
    {
      practica: 'Manejo tradicional del algarrobo (Prosopis pallida) en bosque seco',
      periodo: 'Práctica ancestral; documentada en Santa Elena, Ecuador, en 2014',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'En los bosques secos de Santa Elena, Ecuador, comunidades locales recolectan y procesan las vainas del algarrobo (Prosopis pallida) para alimentación humana y animal. La especie tolera la sequía extrema y suelos salinos, fija nitrógeno y estabiliza suelos degradados; su manejo integrado incluye regeneración natural dirigida, podas periódicas y cosecha de vainas en temporada, sin requerir riego ni insumos externos.',
      fuentes: [
        { label: 'Aguilera Peña (2014) — El algarrobo Prosopis pallida en los ecosistemas secos de Santa Elena, Ecuador, DELOS Vol. 7 No. 20', url: 'https://dialnet.unirioja.es/servlet/articulo?codigo=6453560' },
      ],
    },
    {
      practica: 'Pastoreo tradicional de cabras en el bosque seco de Tumbes: conocimiento local de rutas, agua y forraje',
      periodo: 'Practica documentada en comunidades campesinas del bosque seco de Tumbes, Peru; publicado en 2024',
      tipo: 'ganaderia',
      vigencia: 'en_uso',
      detalle:
        'Temoche y colaboradores (2024) documentaron el pastoreo tradicional de cabras en el bosque seco de Tumbes mediante entrevistas a pastores: el manejo incluye conocimiento detallado de rutas estacionales que siguen la disponibilidad de agua en aguadas y pozas naturales, identificacion de especies forrajeras palatables por temporada, y practica de corral nocturno para proteger el rebano de depredadores. El estudio registra que los pastores ajustan el numero de animales segun la condicion del bosque en cada ano, transfiriendo el conocimiento oral de padre a hijo. La fuente identifica la continuidad de esta practica como relevante para la conservacion del bosque seco, ya que los pastores tradicionales acumulan conocimiento ecologico local sobre dinamica de la vegetacion y regimenes de lluvia que no esta sistematizado por fuentes externas.',
      fuentes: [
        { label: 'Temoche et al. (2024) — Traditional goat herding in the dry forest of Tumbes (Peru): local ecological knowledge and adaptive strategies, PLOS ONE (PubMed Central)', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11851541/' },
      ],
    },
  ],
  humedales_guayaquil: [
    {
      practica: 'Campos elevados y plataformas de cultivo en áreas de desborde',
      periodo: 'Origen aparentemente precolombino; documentados arqueológicamente en 1969',
      tipo: 'suelo',
      vigencia: 'historica',
      detalle:
        'Al norte y este de Guayaquil se registraron extensiones de campos con caballones y plataformas de plantación detrás de los albardones naturales del río Guayas. Elevar el terreno productivo dentro de la llanura de desborde separaba raíces y cultivos de la saturación prolongada y articulaba drenaje y cultivo mediante trabajo colectivo intensivo.',
      fuentes: [
        { label: 'American Antiquity — Ridged Fields in the Rio Guayas Valley, Ecuador', url: 'https://www.cambridge.org/core/journals/american-antiquity/article/abs/ridged-fields-in-the-rio-guayas-valley-ecuador/AF5F97EE20D765AC79DFC934843E4A29' },
      ],
    },
    {
      practica: 'Pesca artesanal tradicional en el Golfo de Guayaquil (Puerto Bolívar)',
      periodo: 'Práctica intergeneracional documentada en comunidades del Golfo de Guayaquil; publicado en 2021',
      tipo: 'recoleccion',
      vigencia: 'en_retroceso',
      detalle:
        'Fernández-Espinosa y colaboradores (2021) documentaron la pesca artesanal en Puerto Bolívar como práctica transmitida de generación en generación con fuerte identidad cultural. El estudio analiza el impacto de la expansión camaronera sobre los manglares del Golfo, que redujo los espacios tradicionales de pesca y desplazó a comunidades que habían organizado su economía en torno al ecosistema costero. La fuente identifica la práctica artesanal como recurso de soberanía alimentaria y arraigo territorial frente a la presión industrial.',
      fuentes: [
        { label: 'Fernández-Espinosa et al. (2021) — Pesca artesanal y manglares en el Golfo de Guayaquil, Revista de Ciencias Sociales (Ve) 27(2):386-400', url: 'https://zenodo.org/records/4968788' },
      ],
    },
    {
      practica: 'Recoleccion tradicional de concha prieta (Anadara tuberculosa) en los manglares del Golfo de Guayaquil',
      periodo: 'Practica intergeneracional documentada en comunidades costeras del estuario de Guayaquil; publicado en YAKU (ULEAM)',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'Moreno Caceres y colaboradores documentaron la recoleccion de concha prieta (Anadara tuberculosa) por comunidades de recolectoras del estuario del Golfo de Guayaquil: las mujeres concheras ingresan al manglar durante la baja marea y extraen la concha del sustrato fangoso entre las raices de los mangles rojos, con canastos y guantes como unica herramienta. El estudio registra que el conocimiento de los ciclos marealogicos, las zonas de mayor densidad de concha y las temporadas de veda es transmitido entre generaciones dentro de las comunidades y es la base de la sostenibilidad artesanal de la actividad. La fuente identifica a la recoleccion de concha prieta como practica de soberania alimentaria y generacion de ingresos en comunidades dependientes del humedal de manglar.',
      fuentes: [
        { label: 'Moreno Caceres et al. — Saberes ancestrales en la recoleccion de concha prieta en el estuario del Golfo de Guayaquil, YAKU Revista de Ciencias del Mar y Costas (ULEAM)', url: 'https://publicacionescd.uleam.edu.ec/index.php/yaku/article/view/2296' },
      ],
    },
  ],
  manglares_pacifico_suramericano: [
    {
      practica: 'Recolección de concha prieta durante la bajamar',
      periodo: 'Desde tiempos precolombinos y vigente en el registro contemporáneo',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'En la costa ecuatoriana, pescadores artesanales recolectan conchas entre raíces de manglar durante la marea baja y reconocen bancos productivos mediante experiencia y uso consuetudinario. En Esmeraldas la actividad se realiza tradicionalmente en grupos familiares con mujeres y niños; las concesiones actuales pueden organizar transporte y áreas comunales de cosecha.',
      fuentes: [
        { label: 'FAO Fisheries — Mangrove cockle fisheries and tenure in Ecuador', url: 'https://www.fao.org/fishery/static/tenure-user-rights/root/volume1/C13.pdf' },
      ],
    },
    {
      practica: 'Custodia: cierres rotativos de 6 a 30 días sobre los bancos de concha',
      periodo: 'Concesión otorgada a Isla Costa Rica en 2000; pesquería medida entre 2009 y 2010',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'La asociación maneja cinco sitios de recolección que se cierran por períodos de 6 a 30 días al mes y se rotan, con un guardia apostado al frente para impedir la entrada de ajenos; el turno de guardia es obligatorio y quien no lo cumple pierde el acceso a las áreas cerradas en los períodos de cosecha, con sanción creciente si reincide. Las dos reglas que los socios se dieron son la talla mínima de 45 mm y el cierre mensual de ciertas áreas, para que ahí ocurran la dispersión larvaria, el asentamiento y el crecimiento. La medición compara tres regímenes de propiedad y la diferencia es clara: en las áreas manejadas de la concesión la captura fue de 34 conchas por hora contra 26 en las áreas abiertas, con tallas medias de 46,96 mm en Anadara tuberculosa y 47,96 mm en A. similis, sobre 6.565 conchas medidas. La salvedad la pone la propia fuente y conviene leerla antes de copiar el modelo: todas las conchas serían más grandes si no fuera por los corrales de engorde, porque las trece familias que tienen corral juntan conchas chicas como semilla, y el autor advierte que si muchas más familias instalaran corral eso podría socavar la pesquería entera.',
      fuentes: [
        { label: 'International Journal of the Commons 5(2), de Christine M. Beitl — Cockles in custody: the role of common property arrangements in the ecological sustainability of mangrove fisheries on the Ecuadorian coast', url: 'https://thecommonsjournal.org/articles/285/files/submission/proof/285-1-2072-1-10-20110914.pdf' },
      ],
    },
    {
      practica: 'Reforestar y vigilar como condición de la tenencia del manglar',
      periodo: 'Concesiones de diez años renovables, otorgadas desde 2000 a 34 comunidades de la costa ecuatoriana',
      tipo: 'suelo',
      vigencia: 'en_uso',
      detalle:
        'La custodia es una concesión de manglar por diez años, renovable: el Estado no entrega el bosque, entrega la custodia a cambio de dos obligaciones concretas. Cada socio tiene que denunciar ante la autoridad el avance de las camaroneras sobre el manglar y tiene que participar de las jornadas periódicas de reforestación; los conflictos se resuelven en la asamblea mensual y al intruso se lo reporta a las autoridades de Hualtaco. El tamaño del problema que esto enfrenta está medido: entre 1969 y 2006 la cobertura original de manglar del Ecuador bajó un 26,5 %, en correlación con el crecimiento de la camaronera, que empezó en los años setenta sobre salitrales y tierras altas. La fuente sostiene que el arreglo dio vuelta la tendencia local —de deforestación a reforestación— y es explícita en lo que no afirma: los beneficios no se reparten parejo y la propiedad común no alcanza por sí sola.',
      fuentes: [
        { label: 'International Journal of the Commons 5(2), de Christine M. Beitl — Cockles in custody: the role of common property arrangements in the ecological sustainability of mangrove fisheries on the Ecuadorian coast', url: 'https://thecommonsjournal.org/articles/285/files/submission/proof/285-1-2072-1-10-20110914.pdf' },
      ],
    },
  ],
  bosque_humedo_occidente_ecuador: [
    {
      practica: 'Agroforestería precolombina de anuales, frutales y especies forestales',
      periodo: 'Cultura Jama-Coaque II, aproximadamente 400–1430 d. C.',
      tipo: 'cultivo',
      vigencia: 'historica',
      detalle:
        'Las comunidades Jama-Coaque II del valle del Jama manejaron un sistema que combinaba anuales domesticadas, árboles perennes y taxones útiles del bosque. Los conjuntos arqueobotánicos y arqueofaunísticos de catorce sitios del valle apuntan a un paisaje manejado como mosaico de bosques fragmentados, no a un campo abierto de cultivo continuo.',
      fuentes: [
        { label: 'Stahl y Pearsall (2011) — Late pre-Columbian agroforestry in the tropical lowlands of western Ecuador, Quaternary International 249: 43-52 (resumen público; el texto completo es de pago)', url: 'https://www.sciencedirect.com/science/article/abs/pii/S1040618211002540' },
      ],
    },
    {
      practica: 'Recolección de frutos del bosque y labranza de canoas (pueblo Chachi)',
      periodo: 'Práctica transmitida generacionalmente; documentada en comunidades Chachi en 2023',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'Las comunidades Chachi de la provincia de Esmeraldas cosechan piña, zapote, papaya, guayaba y otros frutos silvestres del bosque húmedo occidental y labran canoas, bateas y canaletes con maderas seleccionadas del dosel. El sistema no usa fertilizantes ni pesticidas y depende del conocimiento de qué árbol sirve para cada uso y en qué ciclo del año recolectar; identificar esas especies indica qué conservar o reforzar en cualquier diseño de dosel para este tipo de bosque.',
      fuentes: [
        { label: 'Cimarrón Añapa et al. (2023) — Cultura Organizacional y Administración de la Nacionalidad Chachi, Revista Mundo Recursivo Vol. 6 No. 2', url: 'https://www.atlantic.edu.ec/ojs/index.php/mundor/article/download/219/289?inline=1' },
      ],
    },
    {
      practica: 'Uso y recolección de plantas por comunidades afrodescendientes de la cuenca del río Mira, Ecuador',
      periodo: 'Documentado en visitas de campo de julio-agosto 2021 en la cuenca del río Mira (Esmeraldas, Carchi, Imbabura)',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'Cerón Martínez y Burbano Delgado (2025) inventariaron las especies vegetales —y un hongo— usadas por comunidades afrodescendientes de la cuenca del río Mira, en el noroeste de Ecuador. El levantamiento identificó 218 especies con usos en alimentación, medicina, construcción, artesanía y rituales, distribuidas desde el manglar costero hasta el matorral montano seco. La concentración de usos en el bosque húmedo occidental y en los bordes ribereños indica qué estratos de vegetación agrupan el conocimiento etnobotánico activo y cuáles merecen conservación prioritaria en un predio de este tipo de bosque.',
      fuentes: [
        { label: 'Cerón Martínez y Burbano Delgado (2025) — Prospección del recurso florístico afrodescendiente, cuenca del río Mira, Ecuador, CINCHONIA 20(1)', url: 'https://revistadigital.uce.edu.ec/index.php/CINCHONIA/article/view/8180' },
      ],
    },
  ],
  galapagos_matorral_xerico: [
    {
      practica: 'Extracción de sal costera para curar pescado',
      periodo: '1886, 1924–1930 y década de 1960',
      tipo: 'recoleccion',
      vigencia: 'historica',
      detalle:
        'Colonos de Galápagos extrajeron sal de James Bay, en Santiago, en tres períodos documentados y la usaron para curar pescado. La actividad también abastecía una demanda ocasional del continente cuando lluvias intensas inundaban sus salinas costeras. Es una adaptación económica histórica de colonos en una isla árida, no un saber ancestral ni una práctica recomendada para un ecosistema protegido.',
      fuentes: [
        { label: 'Oxford y Watkins (2009) — Galápagos: Both Sides of the Coin, texto reproducido por Galápagos Conservancy en History of Galápagos', url: 'https://www.galapagos.org/about_galapagos/history/' },
      ],
    },
    {
      practica: 'Plantar nativas en los sitios más arruinados de la isla, no en los mejores',
      periodo: 'Proyecto piloto desde 2013 y fases sucesivas hasta 2019, en la isla Baltra',
      tipo: 'suelo',
      vigencia: 'en_uso',
      detalle:
        'Los tres sitios de Baltra se eligieron por un criterio al revés del habitual: alta degradación. Son la Casa de Piedra, el antiguo botadero de basura y el parque eólico, unas tres hectáreas en total, y el objetivo declarado es que la vegetación sucesiva los una en una red de corredores de especies nativas y endémicas. Van más de 4.000 plantas de doce especies nativas y endémicas, y en el aeropuerto se armó un corredor ecológico para que las iguanas terrestres no cruzaran la pista, más jardines que hoy tienen más de 200 plantas endémicas de Baltra: desde entonces se observan visiblemente menos iguanas sobre la pista. Vale la pena ver por qué se ensaya el método en una isla árida: en Santa Cruz la zona húmeda está degradada en un 88 % y la de transición en un 25 %, mientras la árida está en el 0,4 %, así que acá se aprende con poca agua y poco daño previo lo que después hay que aplicar donde el daño ya está hecho.',
      fuentes: [
        { label: 'Fundación Charles Darwin — The Galapagos Verde 2050 Project, informe 2013-2019', url: 'https://www.darwinfoundation.org/en/documents/675/GalapagosVerde2050_en_6BZjBDz.pdf' },
      ],
    },
    {
      practica: 'Caja de captación de agua para establecer el plantín en zona árida',
      periodo: 'Probada en el piloto de 2013 y en las fases siguientes del proyecto, hasta 2019',
      tipo: 'agua',
      vigencia: 'en_uso',
      detalle:
        'La caja Groasis Waterboxx junta y retiene agua de lluvia o agua que se le agrega a mano y la lleva por capilaridad a la zona de raíces; la tapa reduce la exposición al sol y el recipiente protege al plantín de los herbívoros y de la competencia mientras se establece. En Baltra el resultado medido es grande: los plantines de Opuntia echios var. echios plantados con la caja crecieron más rápido que los testigos sin tecnología, y como la especie crece alrededor de dos centímetros por año en condiciones naturales, la caja más que duplicó esa tasa, y eso con las cajas llenas a la mitad de su capacidad a propósito, para ver si la tecnología se sostiene en condiciones áridas de verdad. La misma fuente da el contraejemplo, que es lo que vuelve útil el dato: la tecnología Cocoon, que funciona de manera parecida y guarda entre 20 y 25 litros, bajó la supervivencia de las plantas en Baltra en todas las especies salvo Acacia macracantha. La conclusión no es que las cajas de agua funcionen, sino que funcionan algunas, con algunas especies, y que la fase siguiente del proyecto se replanteó según esa medición.',
      fuentes: [
        { label: 'Fundación Charles Darwin — The Galapagos Verde 2050 Project, informe 2013-2019', url: 'https://www.darwinfoundation.org/en/documents/675/GalapagosVerde2050_en_6BZjBDz.pdf' },
      ],
    },
  ],

  // ── Guayanas y Orinoquia ──────────────────────────────────────────────────────
  guayanas_bosques_tierras_bajas: [
    {
      practica: 'Pesca y recolección amerindia de pequeña escala',
      periodo: 'Práctica de larga historia, documentada como vigente en el plan 2015–2019',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'Comunidades Macushi y Wapishana próximas a las montañas Kanuku sostienen pesca tradicional, recolección de productos forestales maderables y no maderables y caza de subsistencia a pequeña escala. El plan del área protegida considera que esos usos de bajo impacto pueden satisfacer necesidades locales y contribuir a conservar ecosistemas, siempre dentro de acuerdos comunitarios y reglas de manejo.',
      fuentes: [
        { label: 'Protected Areas Commission Guyana — Kanuku Mountains Protected Area Management Plan 2015–2019', url: 'https://www.pac.gov.gy/wp-content/uploads/2022/10/KMPA-Plan.pdf' },
      ],
    },
  ],
  llanos_orinoquia: [
    {
      practica: 'Campos agrícolas elevados de Caño Ventosidad',
      periodo: 'Expansión arauquinoide, entre 1000 y 1400 d.C.',
      tipo: 'suelo',
      vigencia: 'historica',
      detalle:
        'En los Llanos de Barinas se construyeron campos de cultivo prehispánicos asociados por la investigación arqueológica con grupos de selva tropical de la expansión arauquinoide. La elevación y modelado del terreno permitió habilitar superficies agrícolas dentro de una sabana con marcada estacionalidad hídrica.',
      fuentes: [
        { label: 'INDIANA — Campos agrícolas prehispánicos en los Llanos de Barinas, Venezuela', url: 'https://journals.iai.spk-berlin.de/index.php/indiana/article/view/1599' },
      ],
    },
  ],

  sabanas_guayanesas: [
    {
      practica: 'Manejo Pemón del fuego en la Gran Sabana',
      periodo: 'Practicado durante siglos; observado por UNESCO e IUCN en 1999',
      tipo: 'fuego',
      vigencia: 'en_uso',
      detalle:
        'Las comunidades Pemón de Canaima aplican procedimientos tradicionales de encendido y control en la Gran Sabana, donde el fuego participa de la dinámica ecológica. La fuente documenta quemas pequeñas y controladas, pero cualquier traducción a manejo predial debe reconocer la autoridad y el conocimiento Pemón y someterse al plan de fuego y la legislación vigentes.',
      fuentes: [
        { label: 'UNESCO–IUCN — Mission report to Canaima National Park', url: 'https://whc.unesco.org/document/134048' },
      ],
    },
  ],
  guayanas_bosques_inundables_delta: [
    {
      practica: 'Campos elevados y drenajes en sabanas costeras inundables',
      periodo: '650–1650 d. C.; expansión principal entre 1000 y 1450 d. C.',
      tipo: 'suelo',
      vigencia: 'historica',
      detalle:
        'Poblaciones arauquinoides de las Guayanas elevaron miles de superficies de cultivo y excavaron canales, zanjas y caminos en sabanas costeras anegadas o estacionalmente inundables. Elevar el montículo no siempre alcanzaba para proteger los cultivos, y por eso se cavaron canales para controlar la variación del nivel del agua; la forma de los montículos —redondos, cuadrados, rectangulares o alargados— parece responder a la profundidad.',
      fuentes: [
        { label: 'Rostain, S. (2010) — Pre-Columbian Earthworks in Coastal Amazonia, Diversity 2(3): 331-352', url: 'https://www.mdpi.com/1424-2818/2/3/331' },
      ],
    },
  ],
  humedales_orinoco: [
    {
      practica: 'Conucos elevados construidos con palas de madera',
      periodo: 'Documentada en 1745',
      tipo: 'suelo',
      vigencia: 'historica',
      detalle:
        'El misionero Gumilla registró en 1745 que los otomacos construían campos elevados con palas de madera en los Llanos venezolanos, y los describió cultivando sobre campos elevados en la confluencia del Orinoco con el Apure. Elevar el horizonte de cultivo cumplía una función de drenaje donde la sabana se anega cada año.',
      fuentes: [
        { label: 'Rostain, S. (2010) — Pre-Columbian Earthworks in Coastal Amazonia, Diversity 2(3): 331-352', url: 'https://www.mdpi.com/1424-2818/2/3/331' },
      ],
    },
  ],
  manglares_amazon_orinoco_caribe_sur: [
    {
      practica: 'Pesca intensificada y uso estacional de recursos costeros',
      periodo: 'Entre 7500 y 2000 años antes del presente',
      tipo: 'recoleccion',
      vigencia: 'historica',
      detalle:
        'Siete concheros de la costa noroccidental de Guyana registran estrategias de forrajeo costero durante el Holoceno temprano y medio. La integración de zooarqueología e isótopos relaciona fluctuaciones climáticas con intensificación de la pesca, movilidad, uso estacional de recursos y expansión del manglar. El registro no identifica un pueblo histórico concreto ni demuestra una técnica uniforme en toda la costa amazónico-orinoquense.',
      fuentes: [
        { label: 'Daggers y Plew (2026) — Inferring Human Predation and Land Use: An Examination of the Northwestern Guyana Coast Shell Midden Records Amid Environmental Change, Quaternary 9(2): 24 (acceso abierto)', url: 'https://www.mdpi.com/2571-550X/9/2/24' },
      ],
    },
  ],
  // ── Llanuras inundables y bosque seco del interior ────────────────────────────
  sabanas_beni: [
    {
      practica: 'Campos elevados precolombinos de los Llanos de Moxos',
      periodo: 'Precolombino; cartografía integral publicada en 2010 y registrada en 2023',
      tipo: 'suelo',
      vigencia: 'historica',
      detalle:
        'En el norte de Santa Ana de Yacuma se concentraron plataformas elevadas de tierra para intensificar el cultivo en una llanura estacionalmente inundable. La cartografía de alta resolución sobre 416 km² muestra que la extensión de estas obras fue mucho mayor de lo supuesto, pero la fuente advierte que sus modalidades concretas de uso siguen siendo inciertas.',
      fuentes: [
        { label: 'Deutsches Archäologisches Institut — Raised Fields of Northwestern Bolivia: a GIS based analysis', url: 'https://publications.dainst.org/journals/zaak/article/view/4198' },
      ],
    },
  ],
  pantanal: [
    {
      practica: 'Pastoreo extensivo ajustado al pulso de inundación',
      periodo: 'Desde el ciclo minero colonial; documentado en el plan de manejo contemporáneo',
      tipo: 'ganaderia',
      vigencia: 'en_uso',
      detalle:
        'La ganadería extensiva pantaneira se desarrolló para abastecer minas y ciudades y acomodó el rodeo al pulso anual de inundación. Durante las crecientes los animales se concentran en cordilheiras y capões altos y, con aguas bajas, amplían el pastoreo; esta movilidad exige proteger refugios, rutas y capacidad de carga.',
      fuentes: [
        { label: 'ICMBio — Plano de manejo RPPN Estância Ecológica SESC Pantanal', url: 'https://www.gov.br/icmbio/pt-br/assuntos/biodiversidade/unidade-de-conservacao/unidades-de-biomas/cerrado/lista-de-ucs/rppn-estancia-ecologica-sesc-pantanal/arquivos/rppn_sesc_pantanalplanodemanejo.pdf/%40%40download/file/rppn_sesc_pantanalPLANODEMANEJO.pdf' },
      ],
    },
    {
      practica: 'Pesca artesanal de ribereños pantaneiros (30 pescadores, 79 especies)',
      periodo: 'Práctica tradicional documentada en comunidades ribereñas de Mato Grosso; publicado en 2024',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'Figueiredo, Barros y Da Silva (2024) documentaron la pesca artesanal de comunidades ribereñas del Pantanal de Mato Grosso: 30 pescadores identificaron 79 espécies y describieron técnicas de cebo vivo, carnada preparada y pesca nocturna sincronizada con el pulso hidrológico. El estudio muestra que el conocimiento local estructura el calendario de pesca según nivel de agua y migración de especies, lo que reduce la presión en épocas de reproducción sin que exista un protocolo formal de manejo. Para el diseño predial, la fuente orienta a conservar los corredores fluviales y las zonas de desborde que mantienen la conectividad del humedal.',
      fuentes: [
        { label: 'Figueiredo, Barros y Da Silva (2024) — Pesca artesanal e conhecimento ecológico local no Pantanal, Revista Geografias 20(2)', url: 'https://periodicos.ufmg.br/index.php/geografias/article/view/52625' },
      ],
    },
    {
      practica: 'Quemas indígenas para caza y manejo del hábitat por los Guató, Kadiwéu y Bororo del Pantanal',
      periodo: 'Práctica tradicional; documentada en revisión sistemática de 20 estudios; publicado en 2026',
      tipo: 'fuego',
      vigencia: 'en_uso',
      detalle:
        'Dantas y colaboradores (2026) sistematizaron 20 estudios sobre manejo indígena del fuego en Brasil e identificaron que los Guató, Kadiwéu y Bororo del Pantanal usaban fuego controlado para caza, favorecimiento de frutales silvestres, restauración ecológica y agricultura. Los territorios de estos pueblos representan el 7 % de todos los territorios indígenas brasileños con documentación de manejo del fuego. La revisión muestra que el conocimiento local sobre vientos, humedad, ciclos vegetales y fauna determina la prescripción: la práctica no es transferible sin ese contexto cultural y ecológico.',
      fuentes: [
        { label: 'Dantas et al. (2026) — Bridging knowledges through fire: indigenous fire management practices in Brazil, Journal of Ethnobiology and Ethnomedicine 22:57', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13192044/' },
      ],
    },
  ],
  bosque_seco_chiquitano: [
    {
      practica: 'Roza, tala y quema controlada de baja intensidad',
      periodo: 'Práctica chiquitana premisional transmitida hasta la actualidad',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'Los Chiquitanos preparan pequeñas áreas para maíz, yuca, frijol y zapallo mediante tala, roza y quema adaptadas a los ciclos climáticos. La fuente describe conocimiento transmitido entre generaciones para controlar desmontes y chaqueos sin afectar otros sembradíos; no convierte la quema en una recomendación general fuera de su gobernanza y marco legal.',
      fuentes: [
        { label: 'Ciencia y Cultura / SciELO Bolivia — De la espada y la cruz a los tractores y la constitución en la conquista de Chiquitos', url: 'https://www.scielo.org.bo/scielo.php?pid=S2077-33232025000100221&script=sci_arttext' },
      ],
    },
  ],

  // ── Brasil: Cerrado, Caatinga y Mata Atlántica ────────────────────────────────
  sabana_cerrado: [
    {
      practica: 'Quemas pastoriles tempranas en mosaico',
      periodo: 'Práctica tradicional vigente; documentada científicamente en 2019',
      tipo: 'fuego',
      vigencia: 'en_uso',
      detalle:
        'Ganaderos tradicionales del Cerrado realizan quemas pequeñas y estacionales para renovar el forraje y formar un mosaico de edades de combustible. En las áreas comunitarias estudiadas, este patrón también protegió vegetación sensible y redujo el daño de grandes incendios tardíos; su traslado a diseño predial exige prescripción técnica y autorización local.',
      fuentes: [
        { label: 'FAO AGRIS — Seasonal fire management by traditional cattle ranchers prevents the spread of wildfire in the Brazilian Cerrado', url: 'https://agris.fao.org/search/en/providers/122535/records/65df4349b766d82b1800f444' },
      ],
    },
    {
      practica: 'Recolección y preparación del pequi quilombola (Caryocar brasiliense)',
      periodo: 'Práctica documentada en comunidades quilombolas de Minas Gerais; publicado en 2016',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'Pinto y colaboradores (2016) documentaron el uso del pequi (Caryocar brasiliense) en comunidades quilombolas del Cerrado de Minas Gerais: recolección del fruto caído, extracción del carozo con técnica manual para evitar las espinas internas, cocción en aceite y preparación de platos tradicionales. La especie es central para la identidad alimentaria del Cerrado; las familias conocen los árboles productivos de su territorio y los calendarios de fructificación de cada ejemplar. El estudio documenta que las comunidades quilombolas son custodias activas de poblaciones de pequi en paisajes agropecuarios fragmentados.',
      fuentes: [
        { label: 'Pinto et al. (2016) — Uses and conservation of Caryocar brasiliense by quilombola communities, Brazilian Journal of Biology 76(2): 511-519', url: 'https://www.scielo.br/j/bjb/a/Y5VMnVX4vQZFgHb68ypQZ9m/?lang=en' },
      ],
    },
    {
      practica: 'Roças de esgoto en veredas: cultivo en bajos inundables del Cerrado por comunidades tradicionales',
      periodo: 'Práctica documentada en comunidades geraizeiras del norte de Minas Gerais; publicado en 2016',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'Borges y colaboradores (2016) documentaron el sistema de "roças de esgoto" practicado por comunidades geraizeiras en las veredas (bajos inundables con burití) del norte de Minas Gerais: apertura de pequeñas chacras en las márgenes estacionalmente húmedas de los cursos de agua, donde la humedad residual permite cultivar arroz, maíz, mandioca y porotos sin irrigación adicional. El sistema aprovecha la fertilidad acumulada en los depósitos aluviales y el régimen hídrico natural de las veredas para producir durante la estación seca, cuando los campos abiertos están secos. Las comunidades regulan el área a desmontar por temporada para proteger los buritis productores de fruto y las nacientes de agua que alimentan sus propias chacras aguas abajo.',
      fuentes: [
        { label: 'Borges et al. (2016) — Roças de esgoto: cultivo tradicional en las veredas del Cerrado, Ambiente & Sociedade 19(3): 143-162', url: 'https://www.scielo.br/j/asoc/a/bCz9VFmjFYxL6jshrhjGLtd/?lang=en' },
      ],
    },
  ],
  caatinga: [
    {
      practica: 'Fundo de Pasto y pastoreo comunitario de la Caatinga',
      periodo: 'Desde el período colonial y vigente en 2022',
      tipo: 'ganaderia',
      vigencia: 'en_uso',
      detalle:
        'Las Comunidades Tradicionales Fundo de Pasto del Sertão do São Francisco gestionan en común áreas de Caatinga para la cría extensiva, junto con espacios familiares de cultivo. El uso colectivo y las reglas sociales permiten distribuir el acceso a forraje nativo en el semiárido y deben considerarse inseparables de cualquier propuesta física de potreros o cierres.',
      fuentes: [
        { label: 'Embrapa — Comunidades tradicionais Fundo de Pasto y agrobiodiversidad de la Caatinga', url: 'https://www.alice.cnptia.embrapa.br/alice/bitstream/doc/1140187/1/Fundo-de-pasto.-Bianchini.2022.pdf' },
      ],
    },
    {
      practica: 'Cisternas de placa P1MC: captación de agua de lluvia en el semiárido',
      periodo: 'Programa documentado desde el inicio de los años 2000; evaluado en 2016',
      tipo: 'agua',
      vigencia: 'en_uso',
      detalle:
        'Gomes y Heller (2016) evaluaron las cisternas de placa del Programa Um Milhão de Cisternas (P1MC) en 37 comunidades rurales de Pernambuco y Minas Gerais: estructuras de 16.000 litros construidas con placas de cimento, tela metálica y cal, que captan la lluvia de tejados y la almacenan para consumo doméstico. El estudio documenta que las cisternas redujeron la dependencia de fuentes contaminadas y el tiempo de acarreo de agua, con impacto especialmente significativo en la salud de niños y mujeres. La tecnología está basada en conocimientos campesinos de captación de agua previos al programa y fue escalada con participación comunitaria.',
      fuentes: [
        { label: 'Gomes y Heller (2016) — Cisternas de placa: acceso al agua en el semiárido, Engenharia Sanitária e Ambiental 21(3): 623-633', url: 'https://www.scielo.br/j/esa/a/4BS7RNWWrPRkkzv7zgLxZ7F/?format=html&lang=pt' },
      ],
    },
    {
      practica: 'Manejo del umbu (Spondias tuberosa) por comunidades del semiárido de Pernambuco',
      periodo: 'Práctica documentada en comunidades de distintos contextos de uso del Sertão; publicado en 2013',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'Lins Neto y colaboradores (2013) estudiaron el manejo del umbu (Spondias tuberosa) en comunidades del semiárido de Pernambuco con distintos niveles de extracción (comercial, de subsistencia y agrícola) y encontraron que el conocimiento local sobre fenología —cuándo florece, cuándo fructifica y cuánto tolera cada árbol— guía decisiones de cosecha y conservación in situ. Las comunidades diferencian individuos por producción, sabor y época de madurez, y mantienen pies seleccionados en cercas vivas y pasturas. El estudio destaca que el contexto cultural y el grado de inserción en el mercado modifican la intensidad del manejo pero no el repertorio de conocimiento fenológico, que se transmite entre generaciones de forma oral y práctica.',
      fuentes: [
        { label: 'Lins Neto et al. (2013) — Management of Spondias tuberosa (umbu) under different use and knowledge contexts in Northeastern Brazil, Journal of Ethnobiology and Ethnomedicine 9:1', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3570449/' },
      ],
    },
  ],
  caatinga_enclaves_humedos: [
    {
      practica: 'Café sombreado bajo dosel nativo en Baturité',
      periodo: 'Desde 1862 y consolidado a fines del siglo XIX; vigente',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'Pequeños productores de la sierra de Baturité trasladaron el café desde pleno sol hacia el dosel del bosque al observar mayor resistencia a radiación, lluvias e intemperie. El sistema lavoura-floresta conserva sombra y cobertura, aunque la propia historia regional registra envejecimiento de cafetales y desgaste de suelo que un diseño actual debe corregir.',
      fuentes: [
        { label: 'Turismo: Visão e Ação / SciELO — O café sombreado da serra de Baturité', url: 'https://www.scielo.br/j/tva/a/xzXYnDmrkxt4C89fFvv5t3f/?format=html' },
      ],
    },
  ],
  bosques_babacu_maranhao: [
    {
      practica: 'Recolección y quiebra manual del coco babaçu',
      periodo: 'Transmitida por generaciones y vigente en 2019',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'Las quebradeiras de coco babaçu, reconocidas como comunidad tradicional, aprenden desde niñas con sus madres a recolectar, transportar y quebrar el fruto para extraer la almendra. Las leyes de Babaçu Livre protegen en varios municipios el acceso de las mujeres a las palmeras incluso en propiedades privadas, por lo que el diseño predial debe mantener pies productivos y corredores de acceso.',
      fuentes: [
        { label: 'Agência de Notícias IBGE — Quebradeiras de coco babaçu preservam tradição no interior do Maranhão', url: 'https://agenciadenoticias.ibge.gov.br/agencia-noticias/2012-agencia-de-noticias/noticias/23624-quebradeiras-de-coco-babacu-preservam-tradicao-no-interior-do-maranhao' },
      ],
    },
    {
      practica: 'Uso medicinal del babaçu (Attalea speciosa) en comunidad quilombola de Maranhão',
      periodo: 'Práctica documentada en la comunidad quilombola Olho d\'Água dos Grilos; publicado en 2022',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'Amorim, Lucena y Almeida Jr. (2022) documentaron el uso medicinal del babaçu en la comunidad quilombola Olho d\'Água dos Grilos (Maranhão): el endocarpio carbonizado se usa en pomadas y cataplasmas, el aceite de la almendra en ungüentos para inflamaciones y el mesocarpio en preparados digestivos. El estudio calculó un Valor de Uso máximo de 3,68 para la palma, superior a cualquier otra especie registrada, lo que la identifica como especie-clave del sistema medicinal quilombola. La práctica complementa y no sustituye la recolección y quiebra de coco para alimentación documentada en otras fuentes del acervo.',
      fuentes: [
        { label: 'Amorim, Lucena y Almeida Jr. (2022) — Etnobotánica medicinal del babaçu en comunidad quilombola, RBGAS 9(23): 1427-1446', url: 'https://doi.org/10.21438/rbgas(2022)092319' },
      ],
    },
    {
      practica: 'Carbonización del endocarpio del babaçu para uso doméstico y artesanal',
      periodo: 'Práctica documentada en comunidades extractivistas de Maranhão y Pará; publicado en 2016',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'Araújo y colaboradores (2016) documentaron el proceso de carbonización del endocarpio (cáscara dura) del coco babaçu (Attalea speciosa) para producir carbón vegetal de alta densidad energética, utilizado para cocción y actividades artesanales. Después de extraer la almendra para aceite, la cáscara se quema en piras o en hoyos cubiertos con tierra: el proceso concentra el carbono y produce un carbón más durable que el de leña ordinaria. Las quebradeiras integran este paso en el flujo completo de aprovechamiento del fruto, generando ingreso adicional o combustible sin ningún residuo del coco sin uso. La fuente documenta también las emisiones comparadas con otras fuentes energéticas del semiárido para contextualizar el manejo dentro de políticas de transición energética rural.',
      fuentes: [
        { label: 'Araújo et al. (2016) — Produção de carvão vegetal a partir do endocarpo do babaçu, Acta Botanica Brasilica 30(2): 296-302', url: 'https://www.scielo.br/j/abb/a/3963c8cZdXQYxLPVXFLWqHq/?lang=en' },
      ],
    },
  ],
  mata_araucaria_altura: [
    {
      practica: 'Erva-mate sombreada dentro del bosque de araucaria',
      periodo: 'Uso indígena antiguo y manejo comunitario sostenido durante siglos; vigente en 2026',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'Pueblos indígenas Rio d’Areia y familias de Paraná cultivan erva-mate dentro del bosque nativo, manejando cobertura, regeneración y diversidad sin sustituir el dosel. La cosecha de hojas cada tres años, la propagación local y el mantenimiento de frutales y especies forestales protegen suelo, agua y continuidad productiva.',
      fuentes: [
        { label: 'FAO — Mate: the drink that keeps a forest alive', url: 'https://www.fao.org/newsroom/story/mate-the-drink-that-keeps-a-forest-alive/en' },
      ],
    },
    {
      practica: 'Recolección del pinhão (semilla de Araucaria angustifolia) por más de 180 familias en Paraná',
      periodo: 'Cosecha de 2023: 347.090 kg documentados; práctica transmitida por generaciones',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'Starzynski y colaboradores (2026) documentaron la recolección comunitaria del pinhão —semilla de Araucaria angustifolia— en el municipio de Bituruna (Paraná), donde más de 180 familias cosecharon 347.090 kg en 2023. La práctica se realiza entre mayo y agosto, cuando las piñas maduran y caen; el conocimiento de cuáles araucarias producen más, cuándo iniciar la cosecha y cómo almacenar sin perder calidad es parte del patrimonio cultural del bioma. Las araucarias productoras son reconocidas y cuidadas por las familias que las trabajan, lo que genera incentivos concretos para su conservación dentro del bosque nativo.',
      fuentes: [
        { label: 'Starzynski et al. (2026) — Colheita de pinhão em Bituruna (Paraná): famílias, volumes e territórios, Hoehnea 53: e472025 (preprint SciELO)', url: 'https://preprints.scielo.org/index.php/scielo/preprint/view/15784/version/16577' },
      ],
    },
    {
      practica: 'Sistema silvopastoril caíva: pastoreo bovino bajo dosel de araucaria y floresta ombrófila',
      periodo: 'Sistema tradicional documentado en el planalto serrano de Santa Catarina; publicado en 2015',
      tipo: 'ganaderia',
      vigencia: 'en_uso',
      detalle:
        'Mello y Peroni (2015) documentaron el sistema caíva en el planalto serrano de Santa Catarina: bosques de Araucaria angustifolia y floresta ombrófila manejados para pastoreo extensivo de bovinos y suínos bajo el dosel, sin remoción de árboles. Los agricultores mantienen la cobertura arbórea porque regula temperatura, conserva humedad del suelo, provee forraje en forma de frutos caídos (pinhão, frutos de imbuia, guabiroba) y estructura un paisaje que las propias familias perciben como más estable que las pasturas a pleno sol. El estudio destaca que la transmisión del conocimiento del sistema es intergeneracional y que la diversidad florística del caíva está asociada al historial de manejo selectivo de cada propietario.',
      fuentes: [
        { label: 'Mello y Peroni (2015) — Cultural landscapes of the Atlantic Forest: the caíva silvopastoral system in southern Brazil, Journal of Ethnobiology and Ethnomedicine 11:50', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4489030/' },
      ],
    },
  ],
  mata_atlantica_costera: [
    {
      practica: 'Cacao cabruca bajo árboles de la Mata Atlántica',
      periodo: 'Aproximadamente 250 años de cultivo en Bahía; vigente en 2008',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'El sistema cabruca implanta cacao bajo sombra después de ralear selectivamente la vegetación, manteniendo buena parte del arbolado y la función forestal. En el sur de Bahía se lo documenta como una forma agroforestal capaz de proteger biodiversidad, suelos y manantiales, aunque requiere enriquecimiento y manejo que eviten simplificar el dosel.',
      fuentes: [
        { label: 'Secretaria da Agricultura da Bahia — Sistema de cacau cabruca preservando os mananciais', url: 'https://www.ba.gov.br/seagri/noticias/2008/12/09/sistema-de-cacau-cabruca-preservando-os-mananciais' },
      ],
    },
    {
      practica: 'Uso de plantas medicinales por comunidades rurales de Itacaré y Maraú (Bahia)',
      periodo: 'Relevamiento etnobotánico documentado en 2006 en comunidades rurales de Itacaré y Maraú, Bahia',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'Pinto, Amorozo y Furlan (2006) relevaron el uso de plantas medicinales en comunidades rurales de la costa del cacao (Bahia) y documentaron 98 especies utilizadas para tratar dolencias comunes: infusiones y macerados de especies del bosque atlántico costero como Petiveria alliacea, Plectranthus amboineus y Lippia alba. El estudio registra que las personas adultas mayores concentran el conocimiento, que la mayoría de las plantas se obtiene en huertos peridomésticos o en fragmentos de Mata Atlántica cercanos, y que la transmisión intergeneracional está en retroceso. Para el diseño predial, la fuente orienta a mantener en los bordes y huertos las especies de mayor valor de uso local.',
      fuentes: [
        { label: 'Pinto, Amorozo y Furlan (2006) — Conhecimento popular sobre plantas medicinais em comunidades rurais de Mata Atlântica, Itacaré, BA, Acta Botanica Brasilica 20(4): 751-762', url: 'https://scielo.br/scielo.php?pid=S0102-33062006000400001&script=sci_arttext' },
      ],
    },
    {
      practica: 'Pesca artesanal caiçara en Paraty: conocimiento ecológico local y diversificación de artes',
      periodo: 'Práctica documentada en 2012 en comunidades caiçaras de la costa de Paraty, Rio de Janeiro',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'Begossi y colaboradores (2012) documentaron el conocimiento ecológico local de pescadores artesanales caiçaras en Paraty (Rio de Janeiro): los pescadores clasifican las especies por nombre vernáculo, comportamiento estacional, asociación con hábitats y respuesta a artes específicas. La diversificación de artes —rede de espera, linha, tarrafa, gerival— permite adaptar el esfuerzo de pesca a la disponibilidad estacional de distintas especies. El estudio identifica a las comunidades de Paraty como custodias de conocimiento ictiológico local que no tiene equivalente en la literatura científica de la región, y que orienta la selección de artes y épocas de veda para que el manejo pesquero sea culturalmente apropiado y no solo administrativo.',
      fuentes: [
        { label: 'Begossi et al. (2012) — Artisanal fisheries of the Paraty region (Southeastern Brazil): ecological knowledge and fishing techniques, Journal of Ethnobiology and Ethnomedicine 8:34', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3476967/' },
      ],
    },
  ],
  mata_atlantica_interior: [
    {
      practica: 'Coivara quilombola con barbecho',
      periodo: 'Practicada durante siglos; en transformación y retroceso desde mediados del siglo XX',
      tipo: 'cultivo',
      vigencia: 'en_retroceso',
      detalle:
        'Comunidades quilombolas del Vale do Ribeira abren rozas temporales, cultivan y luego dejan barbecho para que la vegetación y el suelo se recuperen antes de un nuevo ciclo. La práctica depende de suficiente superficie, tiempos largos y reglas comunitarias; la reducción territorial y las restricciones desde la década de 1950 alteraron su funcionamiento.',
      fuentes: [
        { label: 'Universidade de São Paulo — Ecologia histórica de populações quilombolas do Vale do Ribeira', url: 'https://teses.usp.br/teses/disponiveis/41/41134/tde-07032010-134736/pt-br.html' },
      ],
    },
  ],
  mata_atlantica_restingas: [
    {
      practica: 'Roça de coivara caiçara con descanso de la tierra',
      periodo: 'Herencia indígena y colonial; actualmente en retroceso',
      tipo: 'cultivo',
      vigencia: 'en_retroceso',
      detalle:
        'Las comunidades caiçaras de restingas, manglares y laderas atlánticas practican roza itinerante para mandioca, maíz, poroto, caña, ñame y plantas medicinales, seguida por un período de pousio. ICMBio señala que la agricultura pierde espacio frente a otras fuentes de ingreso, de modo que su referencia de diseño es el ciclo completo cultivo–descanso y no la quema aislada.',
      fuentes: [
        { label: 'ICMBio — Povos e Comunidades Tradicionais, cultura caiçara', url: 'https://www.gov.br/icmbio/pt-br/assuntos/unidade-de-conservacao/unidades-de-biomas/marinho/lista-de-ucs/apa-de-cairucu/povos-e-comunidades-tradicionais/' },
      ],
    },
  ],
  manglares_atlantico_sur_brasil: [
    {
      practica: 'Extracción diversificada de caranguejo-uçá y mariscos',
      periodo: 'Práctica tradicional documentada oficialmente en 1994',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'Catadores y marisqueiros extraen caranguejo-uçá y otras especies del manglar, diversificando la captura según disponibilidad. Para su traducción a manejo predial o comunitario deben conservarse canales y refugios, respetarse talla, época reproductiva y vedas vigentes, y no inferirse que el registro de 1994 describe el estado actual de cada población.',
      fuentes: [
        { label: 'ICMBio — Relatório de ordenamento do caranguejo-uçá, 1994', url: 'https://www.gov.br/icmbio/pt-br/assuntos/centros-de-pesquisa/biodiversidade-marinha-do-sudeste-e-sul/acervo-digital/relatorio-de-ordenamento/caranguejo/rel_1994_caranguejo_uca_ma.pdf' },
      ],
    },
  ],

  campos_rupestres: [
    {
      practica: 'Recolección estacional de flores siempre-vivas',
      periodo: 'Práctica secular y vigente; reconocida por FAO en 2020',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'Familias campesinas y quilombolas del Espinhaço suben entre abril y octubre para recolectar flores siempre-vivas y permanecer semanas en la sierra. El manejo regula momento e intensidad según el ciclo natural para permitir renovación, y se articula con custodia e intercambio de semillas y plantas alimentarias y medicinales.',
      fuentes: [
        { label: 'FAO Brasil — Apanhadoras e apanhadores de flores sempre-vivas (copia archivada del 04/01/2023: la nota ya no está en fao.org)', url: 'https://web.archive.org/web/20230104000110/https://www.fao.org/brasil/noticias/detail-events/fr/c/1265788/' },
      ],
    },
    {
      practica: 'Extracción de plantas medicinales del campo rupestre: arnica mineira en Ouro Preto',
      periodo: 'Práctica documentada en comunidades extractivistas de la Cadena del Espinhaço; publicado en 2015',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'Messias y colaboradores (2015) documentaron la recolección de plantas medicinales en los campos rupestres de Ouro Preto y Mariana (Minas Gerais), con énfasis en la arnica mineira (Lychnophora spp.): sus inflorescencias y hojas se cosechan manualmente para preparar pomadas y tinturas antiinflamatorias de alta demanda local. El estudio identificó 104 plantas medicinales en 76 familias, con usos en afecciones respiratorias, reumáticas y cutáneas. La recolección se realiza en los campos abiertos sobre afloramientos de cuarcita, donde las especies son endémicas y la extracción no regulada genera sobrepresión; la fuente orienta a planificar cuotas de cosecha y sitios de cultivo complementario para reducir la dependencia del extractivismo silvestre.',
      fuentes: [
        { label: 'Messias et al. (2015) — Plantas medicinais usadas por agricultores de Ouro Preto, Revista Brasileira de Plantas Medicinais 17(1): 76-104', url: 'https://scielo.br/scielo.php?lang=en&pid=S1516-05722015000100076&script=sci_arttext' },
      ],
    },
    {
      practica: 'Recolección de plantas silvestres comestibles en la Chapada Diamantina por comunidades rurales',
      periodo: 'Práctica documentada en comunidades rurales de la Chapada Diamantina, Bahia; publicado en 2021',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'Medeiros y colaboradores (2021) relevaron el uso de plantas silvestres comestibles en comunidades rurales de la Chapada Diamantina (Bahia), región de campos rupestres con afloramientos cuarcíticos. El estudio registró especies de frutas, hojas, tubérculos y semillas comestibles recolectadas directamente en los campos o en los bordes de vegetación que rodean los cultivos. Las personas con mayor conocimiento son adultos mayores que articulan el uso alimentario con el medicinal y transmiten la práctica en el contexto de la recolección. La fuente orienta a mantener parches de vegetación nativa cercanos a las áreas productivas y a identificar cuáles especies rupestres tienen mayor valor de uso local antes de intervenir en los afloramientos.',
      fuentes: [
        { label: 'Medeiros et al. (2021) — Etnobotânica de plantas alimentícias silvestres na Chapada Diamantina (Bahia), Journal of Ethnobiology and Ethnomedicine 17:26', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8157413/' },
      ],
    },
  ],
  // ── Alaska y Hawái ────────────────────────────────────────────────────────────
  alaska_costa_taiga: [
    {
      practica: 'Pesca tradicional Ahtna en Tanada Creek',
      periodo: 'Desde hace más de 1.000 años; continúa en uso',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'El pueblo Ahtna mantiene en Batzulnetas un sitio tradicional de pesca de salmón y transmite allí conocimientos de subsistencia y cultura. Para el diseño territorial, el registro obliga a conservar el paso y los pulsos estacionales de los peces, y a coordinar cualquier obra hidráulica con los titulares culturales del lugar; la estación moderna de monitoreo del parque no debe confundirse con una estructura tradicional Ahtna.',
      fuentes: [
        { label: 'National Park Service — Tanada Creek Fish Weir', url: 'https://www.nps.gov/wrst/learn/management/tanada-creek-fish-weir.htm' },
      ],
    },
    {
      practica: 'Quemas controladas para caribu y bayas silvestres por los Gwich\'in y Koyukon de Alaska',
      periodo: 'Durante milenios; documentado con evidencia historica y entrevistas entre 1999 y 2004',
      tipo: 'fuego',
      vigencia: 'en_retroceso',
      detalle:
        'Natcher et al. (2007) documentaron quemas controladas por pueblos Gwich\'in y Koyukon de la taiga interior de Alaska para abrir el sotobosque, mejorar el habitat para el caribu y potenciar la produccion de bayas silvestres. Los incendios culturales eran intencionales y coordinados entre comunidades, con variabilidad espacial vinculada a los recursos que cada grupo priorizaba estacionalmente. Los autores identifican diferencias intertribales en la seleccion de sitios de quema y en la frecuencia, reflejando adaptaciones locales del manejo del fuego en la taiga boreal-artica de la cuenca del Yukon.',
      fuentes: [
        { label: 'Natcher et al. (2007) — Factors Contributing to the Cultural and Spatial Variability of Landscape Burning by Native Peoples of Interior Alaska, Ecology and Society 12(1)', url: 'https://www.ecologyandsociety.org/vol12/iss1/art7/' },
      ],
    },
  ],
  alaska_tundra_hielo_beringia: [
    {
      practica: 'Almacenamiento subterráneo de alimentos en Beringia',
      periodo: 'Tradicional; transformada hacia mediados del siglo XX y revisada comunitariamente entre 2023 y 2025',
      tipo: 'recoleccion',
      vigencia: 'en_retroceso',
      detalle:
        'Pueblos indígenas de Beringia conservaron alimentos cosechados localmente en sótanos de hielo, escondites subterráneos y pozos. La pérdida de permafrost estable y los cambios sociales alteran su desempeño, por lo que cualquier recuperación exige medir el régimen térmico e hídrico local y trabajar con las comunidades de Sivuqaq, Gambell y Point Hope, no copiar una sección constructiva genérica.',
      fuentes: [
        { label: 'National Park Service — Underground food storage practices in Beringian communities', url: 'https://www.nps.gov/subjects/beringia/sharing-knowledge-of-food-life-history-and-underground-food-storage-practices-in-beringian-communities.htm' },
      ],
    },
    {
      practica: 'Caceria comunal de caribu con lineas de inuksuit y corrales de sauce por los Nunamiut',
      periodo: 'Tradicional; documentada por el NPS en Gates of the Arctic (2021)',
      tipo: 'recoleccion',
      vigencia: 'en_retroceso',
      detalle:
        'Los Nunamiut construian lineas convergentes de figuras de piedra (inuksuit) de hasta ocho kilometros de largo para guiar manadas de caribu hacia corrales de ramas de sauce con lazos de cuero crudo, o hacia rios y lagos donde cazadores en kayak los esperaban. Estas cacerias comunales involucraban hombres, mujeres, ninos y ancianos en roles coordinados, y eran el principal evento subsistencial del otono. El Servicio de Parques documenta el sistema en Gates of the Arctic National Park & Preserve, donde los Nunamiut mantienen presencia cultural activa.',
      fuentes: [
        { label: 'NPS Gates of the Arctic — Nunamiut: The Caribou People (2021)', url: 'https://www.nps.gov/gaar/learn/historyculture/nunamiut-the-caribou-people.htm' },
      ],
    },
  ],
  hawaii_bosques_humedos_secos: [
    {
      practica: 'Estanques costeros hawaianos integrados al ahupuaʻa',
      periodo: 'Construidos principalmente entre 1200 y 1600; restauración comunitaria contemporánea documentada desde 2013',
      tipo: 'agua',
      vigencia: 'en_uso',
      detalle:
        'Hawaianos nativos construyeron estanques costeros con muros de roca y aperturas enrejadas que admitían peces juveniles, mantenían el intercambio de agua y retenían ejemplares de cosecha. Los loko iʻa formaban parte del sistema territorial ahupuaʻa desde montaña a mar; las restauraciones actuales son comunitarias y responden a condiciones y metas propias de cada cuenca, por lo que no deben copiarse sólo por su geometría.',
      fuentes: [
        { label: 'NOAA Fisheries — Hawaiian Fishponds', url: 'https://www.fisheries.noaa.gov/feature-story/hawaiian-fishponds-providing-physical-and-cultural-sustenance' },
      ],
    },
    {
      practica: 'Agroforesteria hawaiana de laderas con ulu, kukui y coco en el sistema ahupua\'a',
      periodo: 'Precontacto; potencial de los terrenos marginales documentado en 2023',
      tipo: 'cultivo',
      vigencia: 'historica',
      detalle:
        'Lee y Lincoln (2023) demostraron que los sistemas agroforestales hawaianos cubrian terrenos marginales con especies arboreas como ulu (breadfruit, Artocarpus altilis), kukui (nuez de vela) y coco, complementando los campos de loi (taro inundado) y los huertos de secano. Estos bosques cultivados aportaban madera, medicina y alimento de reserva mientras mejoraban la fertilidad de laderas volcanicas que no admitian cultivo intensivo. Los autores amplian la comprension del sistema territorial ahupua\'a identificando terrenos marginales como parte activa e integrada de la produccion alimentaria tradicional hawaiana.',
      fuentes: [
        { label: 'Lee y Lincoln (2023) — Forgotten forests: expanding potential land use in traditional Hawaiian agroecosystems, Ecology and Society 28(4)', url: 'https://ecologyandsociety.org/vol28/iss4/art21/' },
      ],
    },
  ],
  hawaii_matorrales_altos_bajos: [
    {
      practica: 'Sistema de campos de secano de Kohala',
      periodo: 'Primera expansión desde el siglo XIV; segunda expansión después de mediados del siglo XVII',
      tipo: 'cultivo',
      vigencia: 'historica',
      detalle:
        'El sistema de campos de secano de la vertiente de sotavento de Kohala permite datar con precisión su desarrollo —expansión e intensificación— combinando datación cronométrica y relativa. Se identifican dos vías, y el mismo patrón se reconoce en otros cuatro sistemas de secano de Maui, Molokaʻi y Hawaiʻi. El artículo es de acceso pago: esta entrada se apoya en su resumen público, que fecha el desarrollo pero no describe la forma de los campos ni los cultivos.',
      fuentes: [
        { label: 'Ladefoged y Graves (2008) — Variable Development of Dryland Agriculture in Hawaiʻi: A Fine-Grained Chronology from the Kohala Field System, Hawaiʻi Island, Current Anthropology 49(5)', url: 'https://www.journals.uchicago.edu/doi/10.1086/591424' },
      ],
    },
    {
      practica: 'Recoleccion de plantas medicinales nativas hawaianas por los kahuna lapaau',
      periodo: 'Precontacto; documentada con analisis biomedico en 2018',
      tipo: 'recoleccion',
      vigencia: 'en_retroceso',
      detalle:
        'Werner, Lee y Kamaka (2018) documentaron las propiedades terapeuticas historicas de plantas nativas hawaianas: kukui para afecciones cutaneas e infantiles, popolo para enfermedades respiratorias, awa para insomnio y dolores musculares, y ohia lehua para facilitar el parto. Estas plantas se recolectaban en ambientes de matorral y bosque de media montana y se preparaban con tecnicas de infusion, masticado y aplicacion topica transmitidas por los kahuna lapaau. Los autores publicaron el trabajo en el contexto de un jardin medicinal de la Universidad de Hawai que preserva el conocimiento fitoterapeutico tradicional hawaiano.',
      fuentes: [
        { label: 'Werner, Lee y Kamaka (2018) — Mala Laau Lapaaau: Hawaiian Healing Garden at JABSOM, Hawaii Journal of Medicine & Public Health 77(5)', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5945929/' },
      ],
    },
  ],

  // ── Oeste de Estados Unidos ───────────────────────────────────────────────────
  pacifico_noroeste_bosques_coniferas: [
    {
      practica: 'Fuego cultural de Warm Springs en bosques mixtos húmedos',
      periodo: 'En uso tradicional hasta aproximadamente 1940; actualmente investigada para restauración',
      tipo: 'fuego',
      vigencia: 'en_retroceso',
      detalle:
        'Pueblos Ichishkin, Kitsht Wasco y Numu de Warm Springs manejaron con fuego de baja severidad un mosaico de bosque mixto, praderas y parches de arándano. La interrupción del fuego cultural redujo la productividad de áreas históricas de cosecha; su restauración debe quedar bajo liderazgo tribal y considerar la estructura actual del bosque, no reproducir sin más una frecuencia histórica.',
      fuentes: [
        { label: 'Steen-Adams y otros (2019) — Traditional knowledge of fire use by the Confederated Tribes of Warm Springs in the eastside Cascades of Oregon, Forest Ecology and Management (copia abierta en PDXScholar)', url: 'https://pdxscholar.library.pdx.edu/iss_pub/120/' },
      ],
    },
    {
      practica: 'Tecnicas ancestrales de pesca de salmon en el Columbia: dipnets, hoop nets y plataformas',
      periodo: 'Tecnicas transmitidas generacionalmente; documentadas activamente por la CRITFC',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'La Columbia River Inter-Tribal Fish Commission (CRITFC), organizacion oficial de las cuatro tribus del Tratado de 1855 (Yakama, Nez Perce, Umatilla y Warm Springs), documenta tecnicas ancestrales de pesca de salmon en el rio Columbia: plataformas de madera construidas sobre el rio con dipnets de hasta 7,5 metros de palo de pino, hoop nets de 1,8-2,4 m de aro, y redes de bolsa con pesos y flotadores. Los materiales originales (redes de canamo, madera de pino, amarres de sinew) y los nudos de red se transmiten generacionalmente como tecnicas de ingenieria heredadas de generacion en generacion.',
      fuentes: [
        { label: 'CRITFC (Columbia River Inter-Tribal Fish Commission) — Fishing Techniques, Tribal Salmon Culture', url: 'https://critfc.org/salmon-culture/tribal-salmon-culture/fishing-techniques/' },
      ],
    },
  ],
  interior_noroeste_palouse_willamette: [
    {
      practica: 'Cosecha Nimiipuu de camas con resiembra por selección',
      periodo: 'Documentada en septiembre de 1805; continúa en uso',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'Familias Nez Perce o Nimiipuu cosechan bulbos de camas y dejan los ejemplares pequeños para que sigan creciendo, una selección que renueva el parche alimentario. La práctica vincula calendario, identificación precisa de plantas y apertura de la pradera; conservarla requiere evitar compactación y pérdida del hábitat y acompañar el manejo Nimiipuu, no tratar el bulbo como un recurso silvestre sin titulares.',
      fuentes: [
        { label: 'National Park Service — Camas', url: 'https://home.nps.gov/articles/000/camas.htm' },
      ],
    },
    {
      practica: 'Quemas anuales de otono para mantener praderas de roble blanco de Oregon por los Kalapuya',
      periodo: 'Documentada en registros historicos de 1826-1847; de origen anterior indeterminado',
      tipo: 'fuego',
      vigencia: 'historica',
      detalle:
        'Boyd (1999) reconstruyo el calendario de quemas Kalapuya en el Valle Willamette usando registros historicos de 1826 a 1847, demostrando que incendios anuales de baja intensidad en otono mantenian praderas de roble blanco de Oregon (Quercus garryana) que de otro modo habrian sido colonizadas por coniferas. Las quemas estaban coordinadas con ciclos de alimento clave —camas, bellotas y avellanas— y con la caza de venado y elk, constituyendo un manejo deliberado e integrado del paisaje. El capitulo es descargable en abierto en el repositorio PDXScholar de Portland State University.',
      fuentes: [
        { label: 'Boyd (1999) — Strategies of Indian Burning in the Willamette Valley, en Indians, Fire and the Land in the Pacific Northwest (OSU Press / PDXScholar)', url: 'https://pdxscholar.library.pdx.edu/anth_fac/165/' },
      ],
    },
  ],
  // Las dos del bajo Klamath: ambas karuk y yurok, ambas en el
  // 357.
  klamath_siskiyou: [
    {
      practica: 'Quema cultural Karuk y Yurok para varas de avellano',
      periodo: 'Revitalizada y documentada en sitios con quemas entre 1989 y 2019',
      tipo: 'fuego',
      vigencia: 'en_uso',
      detalle:
        'Pueblos Karuk y Yurok revitalizan la quema cultural para producir tallos rectos de avellano destinados a la cestería y recuperar relaciones sociales y ecológicas. El monitoreo encontró mayor disponibilidad de tallos útiles después de quemas frecuentes, pero la frecuencia y la ejecución pertenecen a programas indígenas situados y no deben convertirse en una prescripción universal de fuego.',
      fuentes: [
        { label: 'Marks-Block, Lake y Curran (2021) — Revitalized Karuk and Yurok cultural burning to enhance California hazelnut for basketweaving, Fire Ecology 17:6', url: 'https://fireecology.springeropen.com/articles/10.1186/s42408-021-00092-6' },
      ],
    },
    {
      practica: 'Pesca de salmon con weirs y gobernanza de apertura nocturna por los Yurok del bajo Klamath',
      periodo: 'Precontacto hasta siglo XIX; documentado en revision cientifica de 2021',
      tipo: 'recoleccion',
      vigencia: 'historica',
      detalle:
        'Atlas et al. (2021) documentaron el uso de weirs —estructuras ribereñas de madera que canalizaban el salmon hacia trampas— en el bajo rio Klamath por los Yurok. Las reglas de gobernanza incluian la apertura nocturna obligatoria del weir para permitir que parte del cardumen alcanzara los frezaderos rio arriba, sosteniendo la reproduccion. Los autores argumentan que este sistema produjo rendimientos resilientes durante milenios y proponen retomarlo como base de la gestion contemporanea del salmon del Pacifico (Oncorhynchus spp.) en el norte de California.',
      fuentes: [
        { label: 'Atlas et al. (2021) — Indigenous Systems of Management for Culturally and Ecologically Resilient Pacific Salmon, BioScience 71(2)', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7882363/' },
      ],
    },
  ],
  // Las dos del anillo de lomas que rodea el Valle Central: el
  // territorio pomo de las Coast Ranges y North Fork, en el pie
  // de la Sierra, dan los dos 423 por consulta espacial.
  california_matorral_interior: [
    {
      practica: 'La quema de otoño que dejaba afuera los manchones que daban fruto',
      periodo: 'Testimonios pomo recogidos por Omer Stewart en 1935; el capítulo ubica el régimen muchos siglos antes del contacto',
      tipo: 'fuego',
      vigencia: 'historica',
      detalle:
        'El testimonio que Stewart anotó describe un régimen con una decisión adentro: cada otoño se quemaba el campo entero, el fuego corría por el pasto y por el matorral que no servía, y los manchones de arbusto productivo quedaban protegidos de esa quema anual; los fuegos de pasto no molestaban a los árboles grandes. Las notas de 1935 recogen a varios consultantes pomo que prendían fuego deliberadamente en las Coast Ranges y en los valles para favorecer tréboles, para fomentar flores silvestres de bulbo y semilla comestibles, para eliminar matorral, para mejorar el pasto y para arrear la caza y los saltamontes. El efecto que el capítulo documenta es doble y los dos lados sirven para diseñar: el raleo sube la producción de fruto porque saca biomasa muerta y baja la competencia por el agua del suelo, y el mosaico de edades reducía la vulnerabilidad de los caseríos al incendio de verano disparado por rayo. Donde hoy se ve un mar uniforme de chamiso o una ladera de puro Ceanothus, lo que falta es justamente esa quema por parches.',
      fuentes: [
        { label: 'Springer, Valuing Chaparral, cap. 4 (Anderson y Keeley, 2018), copia del Santa Barbara County Fire Safe Council — Native Peoples’ Relationship to the California Chaparral', url: 'https://sbfiresafecouncil.org/wp-content/uploads/2020/05/Native-Relationship-to-Chap_andersonkeeley2018.pdf' },
      ],
    },
    {
      practica: 'Sidra de manzanita machacada en mortero de roca',
      periodo: 'Registro etnográfico de comienzos del siglo XX; la fotografía es de Tasineu Village, North Fork',
      tipo: 'recoleccion',
      vigencia: 'historica',
      detalle:
        'Los frutos de Arctostaphylos se machacaban en un mortero cavado en la roca, que es el paso principal para preparar una bebida tipo sidra; la figura del capítulo identifica a Mollie Cheepo, North Fork Mono, haciendo ese machacado en Tasineu Village, North Fork. El detalle que importa para pensar el recurso es la variación: en el chaparral de California hay más de diez especies de manzanita y cada grupo hacía su sidra con la que tenía a mano, así que la receta sigue a la especie del lugar y no al revés. La bebida servía además para humedecer comidas secas —semillas molidas de Salvia columbariae, larvas de avispa, semillas de flores silvestres prensadas en bollos— y Merriam la describió en 1902 como la mejor sidra de manzana, fresca y deliciosa. La madera de manzanita, aparte, quema muy caliente y deja buenas brasas, y con eso se tostaban semillas y otras comidas.',
      fuentes: [
        { label: 'Springer, Valuing Chaparral, cap. 4 (Anderson y Keeley, 2018), copia del Santa Barbara County Fire Safe Council — Native Peoples’ Relationship to the California Chaparral', url: 'https://sbfiresafecouncil.org/wp-content/uploads/2020/05/Native-Relationship-to-Chap_andersonkeeley2018.pdf' },
      ],
    },
  ],
  rocosas_norte_praderas_montanas: [
    {
      practica: 'Fuego cultural salish y pend d’Oreille',
      periodo: 'Durante miles de años; con usos contemporáneos documentados por las tribus',
      tipo: 'fuego',
      vigencia: 'en_uso',
      detalle:
        'Pueblos salish, pend d’Oreille y vecinos usaron fuego periódico en las Rocosas del norte para favorecer alimentos, medicinas, forraje y espacios de tránsito. Organizaciones tribales contemporáneas vuelven a aplicar conocimiento cultural frente a combustibles acumulados, pero cada quema requiere liderazgo indígena, objetivos locales y evaluación actual de riesgo.',
      fuentes: [
        { label: 'National Park Service — Indigenous fire practices shape our land', url: 'https://www.nps.gov/subjects/fire/indigenous-fire-practices-shape-our-land.htm' },
      ],
    },
    {
      practica: 'Cosecha selectiva de bulbos de camas (Camassia quamash) en praderas humedas del norte de las Rocosas',
      periodo: 'Milenios de practica indigena; ensayo experimental validado 2015-2021',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'Stucki, Rodhouse y Reuter (2021) evaluaron durante seis anos en norte de Idaho (territorio Nez Perce y Salish) el efecto de la cosecha selectiva de bulbos adultos de camas. La cosecha sostenida de mas de 800 bulbos por temporada mantuvo o incremento las poblaciones adultas, y la combinacion de quema y cosecha tuvo efecto positivo sobre los adultos. El estudio valida el conocimiento ecologico tradicional: la cosecha era manejo activo de las praderas humedas subalpinas, no solo aprovechamiento extractivo, y el estudio evalua su implementacion en un area protegida con colaboracion tribal.',
      fuentes: [
        { label: 'Stucki, Rodhouse y Reuter (2021) — Effects of traditional harvest and burning on common camas abundance in Northern Idaho, Ecology and Evolution', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8668748/' },
      ],
    },
  ],
  rocosas_sur_sky_islands: [
    {
      practica: 'Agricultura de secano pueblo en suelos de pómez',
      periodo: 'Durante unos 400 años en Frijoles Canyon; registro arqueológico e histórico',
      tipo: 'agua',
      vigencia: 'historica',
      detalle:
        'Los Pueblo ancestrales cultivaron maíz, frijol y calabaza en suelos de pómez mediante diques pequeños, acolchado de grava, cuadros de cultivo y hoyos profundos y espaciados. El pómez absorbía agua y la liberaba lentamente a las raíces, una adaptación al secano del Pajarito Plateau; se trata de evidencia histórica en un paisaje que sigue siendo culturalmente significativo para pueblos Pueblo actuales.',
      fuentes: [
        { label: 'National Park Service — Ancestral Pueblo farming', url: 'https://home.nps.gov/band/learn/historyculture/ancestral-pueblo-farming.htm' },
      ],
    },
    {
      practica: 'Cultivo de agave domesticado en campos de piedra aridos por Hohokam y Sinagua en Arizona',
      periodo: 'Ca. 700-1450 d.C. (evidencia arqueologica y analisis de ADN)',
      tipo: 'cultivo',
      vigencia: 'historica',
      detalle:
        'Hodgson y colaboradores (2023) identificaron seis taxones de agave domesticados por Hohokam, Sinagua y Ancestral Pueblo en Arizona: A. murpheyi, A. delamateri, A. phillipsiana, A. sanpedroensis, A. verdensis y A. yavapaiensis. Los cultivaban en terrazas y campos de roca construidos en bajadas aridas, con hornos de tierra para asar los corazones. El ADN sugiere al menos tres domesticaciones locales independientes, posicionando a Arizona como centro secundario de domesticacion del agave. Los clones persisten hoy asociados a las estructuras agricolas originales como legado vivo del paisaje precontacto.',
      fuentes: [
        { label: 'Hodgson et al. (2023) — Pre-contact Agave domesticates: living legacy plants in Arizona\'s landscape, Annals of Botany 132(4)', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10799993/' },
      ],
    },
  ],
  grandes_llanuras_pradera_alta_mixta: [
    {
      practica: 'Quema indígena para sostener la pradera y el bisonte',
      periodo: 'Antes del asentamiento europeo; parte de un régimen de fuego que sostuvo la pradera durante los últimos 5.000 años',
      tipo: 'fuego',
      vigencia: 'historica',
      detalle:
        'Pueblos indígenas de las llanuras usaron fuego para producir brotes verdes y atraer bisontes, reforzando procesos que también iniciaban los rayos. La quema limitaba el avance leñoso y renovaba el pastizal, pero el registro ecológico regional no define una frecuencia transferible ni reemplaza la autoridad tribal, el análisis de combustible o la normativa actual.',
      fuentes: [
        { label: 'National Park Service — Fire regime at Tallgrass Prairie', url: 'https://www.nps.gov/tapr/learn/nature/fire-regime.htm' },
      ],
    },
    {
      practica: 'Agricultura ribereña de milpa y girasol por mujeres Hidatsa, Mandan y Arikara en el rio Knife',
      periodo: 'Ca. 1200-1845 d.C. (pueblos documentados arqueologicamente)',
      tipo: 'cultivo',
      vigencia: 'historica',
      detalle:
        'En los pueblos de tierra del rio Knife (actual Dakota del Norte), las mujeres Hidatsa, Mandan y Arikara cultivaban maiz, frijol, calabaza y girasol usando herramientas de hueso de bisonte y madera. Los excedentes se deshidrataban y almacenaban en pozos de cache subterraneos. Sus cosechas eran el bien de intercambio mas demandado de la region: tribus nomadas como Cheyenne, Crow y Assiniboine viajaban a comerciar pieles y metalware por estas cosechas vegetales, convirtiendo a los pueblos del rio Knife en centros comerciales permanentes de las Grandes Llanuras.',
      fuentes: [
        { label: 'NPS Knife River Indian Villages — Subsistence: Tribal Nutrition & Health', url: 'https://www.nps.gov/articles/subsistence.htm' },
      ],
    },
  ],
  gran_cuenca_meseta_colorado: [
    {
      practica: 'Riego de plantas silvestres alimenticias en Owens Valley',
      periodo: 'Documentada a comienzos del período histórico; origen anterior no fechado',
      tipo: 'agua',
      vigencia: 'historica',
      detalle:
        'Los paiute de Owens Valley construyeron y mantuvieron acequias para regar gramíneas de semilla y otras plantas alimenticias sin depender de cultivos domesticados. La derivación de arroyos expandía y estabilizaba la producción vegetal en el piso árido del valle, y constituye un sistema indígena de vegecultura desarrollado localmente.',
      fuentes: [
        { label: 'Lawton, Wilke, DeDecker y Mason (1976) — Agriculture Among the Paiute of Owens Valley, The Journal of California Anthropology 3(1) (copia abierta en eScholarship)', url: 'https://escholarship.org/uc/item/0595h88m' },
      ],
    },
    {
      practica: 'Recoleccion estacional de pinones (Pinus monophylla) por los Shoshone-Paiute del Sur',
      periodo: 'Precontacto hasta el presente; reconocida formalmente en Great Basin NP',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'Los Shoshone-Paiute del Sur migraban estacionalmente en otono a los bosques de pinon-junipero del Gran Cuenca para cosechar pinones de Pinus monophylla, semilla con alta densidad calorica almacenada en cestas para sustentar la dieta invernal. El Servicio de Parques documenta la practica en Great Basin National Park y la reconoce en su planificacion de visitas: acuerdos de recoleccion tribal permiten que la practica continue actualmente. La pagina del parque describe la importancia historica y contemporanea de la cosecha para las comunidades indigenas de la region.',
      fuentes: [
        { label: 'NPS Great Basin National Park — Pine Nut Gathering', url: 'https://www.nps.gov/grba/planyourvisit/pinenutgathering.htm' },
      ],
    },
  ],

  // ── Este y sur de Estados Unidos ──────────────────────────────────────────────
  noreste_grandes_lagos_bosques: [
    {
      practica: 'Quema cultural ojibwe para arándanos en Stockton Island',
      periodo: 'Durante siglos; reintroducida en Stockton Island en 2017 y repetida en 2021',
      tipo: 'fuego',
      vigencia: 'en_uso',
      detalle:
        'Pueblos ojibwe de los Grandes Lagos usaron fuego para favorecer arándanos en los pinares abiertos de Stockton Island y reactivaron quemas culturales con alianzas tribales contemporáneas. La práctica mantiene claros y plantas de alimento, pero su diseño y ejecución corresponden a las comunidades Red Cliff, Bad River y otras organizaciones tribales participantes, junto con las condiciones actuales del sitio.',
      fuentes: [
        { label: 'National Park Service — Indigenous fire practices shape our land', url: 'https://www.nps.gov/subjects/fire/indigenous-fire-practices-shape-our-land.htm' },
      ],
    },
    {
      practica: 'Las Tres Hermanas Haudenosaunee: policultivo de maíz, frijol y calabaza',
      periodo: 'Documentado como práctica del noreste durante siglos; análisis de eficiencia publicado en 2016',
      tipo: 'cultivo',
      vigencia: 'en_retroceso',
      detalle:
        'Mt. Pleasant (2016) calculó la productividad calórica del sistema Tres Hermanas Haudenosaunee (Iroquois) combinando datos agronómicos y registros históricos: la asociación maíz-frijol-calabaza producía aproximadamente 12,25 × 10⁶ kcal/ha, por encima del maíz en monocultivo. El maíz aportaba estructura para el frijol, el frijol fijaba nitrógeno y la calabaza cubría el suelo; la nixtamalización del maíz con cal completaba el perfil nutricional. El estudio sitúa la práctica en el noreste y los Grandes Lagos como base alimentaria de poblaciones sedentarias, no como técnica de subsistencia marginal.',
      fuentes: [
        { label: 'Mt. Pleasant (2016) — A new paradigm for pre-Columbian agriculture in North America, Ethnobiology Letters 7(1)', url: 'https://ojs.ethnobiology.org/index.php/ebl/article/view/721' },
      ],
    },
    {
      practica: 'Cosecha y gestión del manoomin (Zizania palustris, arroz silvestre) por el pueblo Anishinaabe',
      periodo: 'Práctica ancestral desde siglos pre-contacto; caracterización del lago Superior publicada en 2023',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'Hosterman y colaboradores (2023) caracterizaron el ecosistema y el significado cultural del manoomin (arroz silvestre, Zizania palustris) en el lago Superior para el pueblo Anishinaabe: las mujeres lideraban la cosecha desde canoa, atando o vinculando los tallos antes de que las semillas maduraran para marcar derechos sobre camas específicas, y luego golpeando los tallos con varas para desprender el grano maduro sin arrancar la planta. El estudio documenta que el manoomin es simultáneamente alimento, indicador de salud del ecosistema y marcador legal de derechos de caza y pesca del Tratado en los territorios tribales del lago Superior. La gestión Anishinaabe del arroz silvestre es inseparable del mantenimiento de la calidad del agua y de las relaciones intergeneracionales de cuidado del lago.',
      fuentes: [
        { label: 'Hosterman et al. (2023) — Lake Superior Manoomin: cultural and ecosystem characterization study, Ecology and Society 28(3):17', url: 'https://ecologyandsociety.org/vol28/iss3/art17/' },
      ],
    },
  ],
  apalaches_bosques_y_rivercane: [
    {
      practica: 'Manejo de rivercane mediante fuego indígena',
      periodo: 'Histórica y aún viva en la cestería; el hábitat conserva cerca del 2 % de su extensión anterior',
      tipo: 'fuego',
      vigencia: 'en_retroceso',
      detalle:
        'Pueblos indígenas de los Apalaches favorecieron los cañaverales de rivercane con fuego y otras intervenciones, y comunidades Cherokee mantienen su uso cultural en la cestería. El manejo sostenía claros ribereños soleados, limitaba la invasión leñosa y aportaba estabilización de orillas; su aplicación actual requiere autoridad tribal y planificación específica de fuego, no una receta predial genérica.',
      fuentes: [
        { label: 'National Park Service — Rivercane', url: 'https://home.nps.gov/articles/000/rivercane.htm' },
      ],
    },
    {
      practica: 'Cosecha Cherokee de wasdi (ramps, Allium tricoccum) con protocolo de no-arranque',
      periodo: 'Práctica de la Banda Oriental de los Cherokee; documentada en 2023',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'Chen y colaboradores (2023) documentaron el protocolo Cherokee de cosecha de wasdi (Allium tricoccum) en los Apalaches: los recolectores cortan hojas y tallos y dejan intactos la raíz y el rizoma, lo que permite la regeneración del bulbo en la misma temporada. La Banda Oriental de los Cherokee mantiene este protocolo activamente en sus territorios en las montañas del suroeste de Carolina del Norte; el estudio documenta que las poblaciones cosechadas según este método muestran menor reducción de densidad que las sometidas a arranque completo. El wasdi es especie de sotobosque sombreado dependiente del mantillo forestal.',
      fuentes: [
        { label: 'Chen et al. (2023) — Cherokee ramp harvesting protocols support population persistence, Ecology and Society 28(2):13', url: 'https://ecologyandsociety.org/vol28/iss2/art13/' },
      ],
    },
    {
      practica: 'Recolección soberana de 76 especies vegetales por la Nación Cherokee en el Buffalo National River bajo acuerdo de manejo territorial',
      periodo: 'Práctica tradicional; acuerdo de recolección formalizado en 2024; publicado en 2026',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'Evans y Stoffle (2026) documentaron 76 especies vegetales de uso contemporáneo por la Nación Cherokee en la cuenca del Buffalo National River: 53 medicinales, 35 alimentarias y 5 artesanales incluyendo rivercane para cestería. El estudio describe cómo la Nación negoció con el Servicio de Parques un acuerdo de manejo territorial que codifica los protocolos estacionales de cosecha, las cantidades aceptables y los principios de sustentabilidad del conocimiento tradicional Cherokee. La fuente subraya que la autoridad soberana sobre el conocimiento botánico precede y excede la función de "relevancia cultural" que la gestión federal tiende a asignarle, y que el acuerdo es un instrumento de derecho indígena, no solo de conservación.',
      fuentes: [
        { label: 'Evans y Stoffle (2026) — From cultural significance to sovereign authority: ethnobotany and the Cherokee Nation plant gathering agreement, Frontiers in Sustainable Resource Management 3:1918750', url: 'https://www.frontiersin.org/journals/sustainable-resource-management/articles/10.3389/fsrma.2026.1918750/full' },
      ],
    },
  ],
  ozarks_transicion_bosque_pradera: [
    {
      practica: 'Quema indígena otoñal de praderas de los Ozarks',
      periodo: 'Documentada por una observación colonial de 1750; continuidad no establecida por la fuente',
      tipo: 'fuego',
      vigencia: 'historica',
      detalle:
        'Una observación colonial de 1750 atribuyó a pueblos indígenas de la región la quema de praderas al final del otoño, cuando el pasto estaba seco. El parque explica que el fuego conserva claros, sabanas y especies adaptadas frente al avance de árboles, pero la cita histórica no identifica un pueblo concreto ni basta para definir intensidad, frecuencia o autorización actuales.',
      fuentes: [
        { label: 'National Park Service — Prescribed burns at Ozark National Scenic Riverways', url: 'https://www.nps.gov/ozar/learn/management/prescribedburns.htm' },
      ],
    },
    {
      practica: 'Forrajeo estacional Osage: nueces, uvas silvestres, pawpaw y raíces',
      periodo: 'Documentado en Missouri Encyclopedia con base en fuentes históricas del siglo XVIII al XIX',
      tipo: 'recoleccion',
      vigencia: 'historica',
      detalle:
        'Lookingbill (2020) documenta que el pueblo Osage organizaba expediciones de forrajeo en agosto y septiembre para recolectar nueces, avellanas, pacanas, uvas silvestres, pawpaws y raíces en las colinas de los Ozarks, complementando los jardines de maíz, frijol y calabaza mantenidos cerca de las aldeas. El forrajeo aprovechaba la productividad otoñal del ecotono entre bosque y pradera antes de los largos inviernos del Missouri. Es un registro histórico de una práctica interrumpida por el desplazamiento forzado; la fuente no documenta continuidad contemporánea en los Ozarks.',
      fuentes: [
        { label: 'Lookingbill (2020) — Osage Nation, Missouri Encyclopedia', url: 'https://missouriencyclopedia.org/groupsorganizations/osage' },
      ],
    },
    {
      practica: 'Agricultura Caddo: maíz, calabaza, porotos y zapallo en la transición bosque-pradera del río Arkansas',
      periodo: 'Desde aproximadamente 700-800 d. C. hasta el período de contacto europeo',
      tipo: 'cultivo',
      vigencia: 'historica',
      detalle:
        'El pueblo Caddo adoptó la agricultura en la transición bosque-pradera entre el río Arkansas, el río Rojo y los Ozarks, cultivando maíz y calabaza como cultivos primarios que, combinados con porotos y zapallo, constituyeron la base alimentaria de asentamientos permanentes. El Servicio de Parques documenta que el crecimiento demográfico resultado de los excedentes agrícolas posicionó a los Caddo como intermediarios en redes de intercambio regionales extendidas, articulando bienes de las praderas, los bosques del este y el Golfo. Es un caso de intensificación agrícola en un ecotono bosque-pradera que generó complejidad política y comercial, no solo subsistencia.',
      fuentes: [
        { label: 'National Park Service — Early Caddo History (El Camino Real de los Tejas National Historic Trail)', url: 'https://www.nps.gov/articles/000/early-caddo-history.htm' },
      ],
    },
  ],
  gulf_mississippi_piney_woods: [
    {
      practica: 'Campos elevados misisipianos con fertilización orgánica',
      periodo: 'Período misisipiano, hace entre 500 y 1.000 años',
      tipo: 'suelo',
      vigencia: 'historica',
      detalle:
        'Pueblos del período misisipiano construyeron montículos de suelo en campos de valles fluviales y los fertilizaron con pescado u otros materiales orgánicos. La asociación de maíz en el centro, frijol en los lados y calabaza como cobertura organizaba volumen de suelo, nutrientes y estratos vegetales, pero se presenta como evidencia histórica y no como continuidad tribal contemporánea.',
      fuentes: [
        { label: 'National Park Service — Mississippian Period: 500 to 1,000 years ago', url: 'https://www.nps.gov/articles/000/mississippian-period-500-to-1-000-years-ago.htm' },
      ],
    },
  ],
  sudeste_sabanas_pino_largo: [
    {
      practica: 'Quema indígena en sabanas de pino largo',
      periodo: 'Anterior al asentamiento no indígena; interrumpida durante los últimos tres siglos',
      tipo: 'fuego',
      vigencia: 'historica',
      detalle:
        'Pueblos indígenas del sudeste usaron fuego junto con los incendios por rayos para mantener el ecosistema abierto de pino largo, mejorar hábitat de caza y limitar combustibles. La sustitución posterior por agricultura y plantaciones de pino loblolly redujo ese paisaje; la evidencia explica una trayectoria ecológica, pero no identifica en esta fuente una comunidad contemporánea ni una pauta operativa de quema.',
      fuentes: [
        { label: 'Zhang, Majumdar y Schelhas (2010) — Changes in Woodland Use from Longleaf Pine to Loblolly Pine, Sustainability 2(9)', url: 'https://www.mdpi.com/2071-1050/2/9/2734' },
      ],
    },
    {
      practica: 'Horticultura Muscogee/Creek: maíz como mitad de la dieta, conservación de semillas',
      periodo: 'Práctica documentada en el huerto cultural Muscogee; publicado en 2019',
      tipo: 'cultivo',
      vigencia: 'en_retroceso',
      detalle:
        'Tyner y colaboradores (2019) documentaron el huerto cultural Muscogee (Creek) y registraron que el maíz constituía históricamente la mitad de la dieta del pueblo, con variedades patrimoniales conservadas mediante selección propia. El proyecto Ekvn-Yefolecv (Nuestra Tierra) trabaja para recuperar la agricultura tradicional en los bosques de pino largo del sudeste, con siembra de variedades de maíz, calabaza y frijol sin insumos externos. El estudio identifica la conservación de semillas como práctica de soberanía alimentaria activa, no como arqueología agrícola.',
      fuentes: [
        { label: "Tyner et al. (2019) — Este Mvskokvlke Em Vye Cvpofuce: the Mvskoke Cultural Community Garden, Tribal College Journal 30(3)", url: 'https://tribalcollegejournal.org/este-mvskokvlke-em-vye-cupofuce-the-mvskoke-cultural-community-garden/' },
      ],
    },
    {
      practica: 'Trampa de peces en forma de V (fish weir) del río Catawba construida por los Catawba Indians',
      periodo: 'Período prehispánico; inscrita en el Registro Nacional de Lugares Históricos de EE. UU.',
      tipo: 'recoleccion',
      vigencia: 'historica',
      detalle:
        'Los Catawba Indians construyeron una doble estructura en forma de V con largas filas de rocas en el vado del río Catawba (Nation Ford, Carolina del Sur): las filas convergían aguas abajo hacia una abertura donde se colocaban cestos de rivercane o trampas de matorral para capturar los peces arrastrados por la corriente. La estructura, nominada al Registro Nacional de Lugares Históricos, es un ejemplo de ingeniería hidráulica indígena que transforma la energía del río en un sistema de captura pasiva. La elección del vado aprovecha la reducción de profundidad y el aumento de velocidad como mecanismo de concentración de peces.',
      fuentes: [
        { label: 'NPS / National Register of Historic Places — Nation Ford Fish Weir Nomination Form [PDF institucional]', url: 'https://npgallery.nps.gov/GetAsset/5e6a4a0a-6217-4632-8063-437c6655bb5c' },
      ],
    },
  ],
  sur_templado_humedo_eeuu: [
    {
      practica: 'Quemas periódicas de pinares y sabanas de pino largo',
      periodo: 'Anterior al asentamiento europeo y continuada por pobladores coloniales',
      tipo: 'fuego',
      vigencia: 'historica',
      detalle:
        'La síntesis forestal del sudeste registra que el fuego se usó para manipular el ambiente y que los primeros colonos adoptaron quemas periódicas para mejorar el forraje y frenar el sotobosque. El régimen de superficie coincide con la adaptación del pino largo y mantiene una sabana abierta donde, sin fuego, avanzan leñosas densas.',
      fuentes: [
        { label: 'Oswalt y otros (2012) — History and Current Condition of Longleaf Pine in the Southern United States, USDA Forest Service GTR-SRS-166 (GovInfo)', url: 'https://www.govinfo.gov/content/pkg/GOVPUB-A13-PURL-gpo39900/pdf/GOVPUB-A13-PURL-gpo39900.pdf' },
      ],
    },
    {
      practica: 'Cosecha y manejo del wasdi (ramps, Allium tricoccum) en bosques apalaches por los Cherokee',
      periodo: 'Historica continua; investigacion colaborativa documentada 2018-2023',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'Baumflek et al. (2023) documentaron en los Apalaches del sureste la cosecha del wasdi (Allium tricoccum, ramps), planta alimenticia y medicinal central para los Cherokee del Eastern Band. La investigacion colaborativa entre el USFS, la nacion Cherokee y socios universitarios evaluo experimentalmente tasas de cosecha sostenibles en bosques mesofilos de Blue Ridge. El articulo argumenta que la soberania alimentaria indigena y la investigacion participativa deben guiar el manejo, frente a la presion comercial creciente que amenaza las poblaciones silvestres de wasdi.',
      fuentes: [
        { label: 'Baumflek et al. (2023) — Doing research together: wasdi (Allium tricoccum) plants guide dynamic research collaborations in Cherokee landscapes, Ecology and Society 28(2)', url: 'https://ecologyandsociety.org/vol28/iss2/art13/' },
      ],
    },
  ],
  everglades_manglares_sur_florida: [
    {
      practica: 'Huertos seminolas en islas altas del humedal',
      periodo: 'Entre 1842 y 1855, antes de la destrucción documentada del campamento',
      tipo: 'cultivo',
      vigencia: 'historica',
      detalle:
        'El jefe seminola Holata Micco, conocido también como Billie Bowlegs, y su familia mantuvieron frutales y huertos en tierras relativamente altas y fértiles dentro del paisaje húmedo. El caso muestra una implantación productiva ajustada a microrelieves secos, pero es un registro histórico interrumpido violentamente en 1855 y no evidencia continuidad de esa parcela ni una técnica general para los Everglades.',
      fuentes: [
        { label: 'National Park Service — Deep Lake', url: 'https://www.nps.gov/bicy/learn/historyculture/deep-lake.htm' },
      ],
    },
    {
      practica: 'Watercourts Calusa: recintos de sedimento y concha para almacenar peces vivos',
      periodo: 'Aproximadamente 1300-1400 d.C., en el sitio de Key Marco y zonas adyacentes',
      tipo: 'recoleccion',
      vigencia: 'historica',
      detalle:
        'Thompson y colaboradores (2020) identificaron y describieron los watercourts Calusa: estructuras rectangulares de 2.670 a 3.350 m² construidas con sedimento y concha que funcionaban como reservorios de agua conectados a la bahía para mantener peces vivos después de la captura. Las redes de tiro y el ahumado y secado completaban la cadena: captura, almacenamiento, procesamiento y conservación en un ecosistema costero sin refrigeración. El sistema redujo la incertidumbre de la pesca diaria y sostuvo una de las jefaturas indígenas más complejas del sudeste norteamericano sin necesidad de agricultura.',
      fuentes: [
        { label: 'Thompson et al. (2020) — Calusa aquaculture: watercourts and the origins of fishing infrastructure, PNAS 117(15): 8374-8381', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7165460/' },
      ],
    },
    {
      practica: 'Construcción intencional de montículos de conchillas por los Calusa: ingeniería de paisaje en Mound Key',
      periodo: 'Siglos I-XVI d. C.; la isla de Mound Key es íntegramente antropogénica',
      tipo: 'suelo',
      vigencia: 'historica',
      detalle:
        'Thompson y colaboradores (2016) demostraron mediante geoarqueología que los Calusa no acumularon conchas pasivamente como desechos, sino que excavaron y redeposaron estratégicamente acumulaciones antiguas para construir montículos, plataformas, canales y la propia isla de Mound Key. El proceso convirtió escombros de millennio en infraestructura de paisaje: la isla resultante funcionó como capital política del reino Calusa, con plataformas ceremoniales y residencias de élite. La distinción entre midden (basural orgánico) y midden-mound (estructura intencional) es técnica y requiere análisis geoarqueológico de estratigrafía interna; sin él, un montículo de conchillas no puede clasificarse como construcción deliberada.',
      fuentes: [
        { label: 'Thompson et al. (2016) — From Shell Midden to Midden-Mound: The Geoarchaeology of Mound Key, an Anthropogenic Island in Southwest Florida, PLOS ONE 11(4): e0154207', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4849735/' },
      ],
    },
  ],

  // ── México ────────────────────────────────────────────────────────────────────
  baja_california_desiertos_y_sierras: [
    {
      practica: 'Oasis agroforestales de las misiones bajacalifornianas',
      periodo: 'Introducidos durante la fundación de dieciséis misiones entre 1697 y 1774; algunos oasis productivos perduran',
      tipo: 'agua',
      vigencia: 'en_uso',
      detalle:
        'La agricultura irrigada de estos oasis surgió con las misiones jesuitas, no como una práctica agrícola prehispánica: el estudio registra campos de cereales y legumbres, huertos, frutales y viñedos asociados al control del agua. Su interés de diseño está en concentrar diversidad productiva alrededor de surgencias escasas, pero debe conservarse el contexto colonial y no atribuirse el sistema introducido a los pueblos indígenas que ya usaban esos lugares de agua.',
      fuentes: [
        { label: 'Sociedad y Ambiente — La agricultura fundacional de los oasis de Baja California', url: 'https://revistas.ecosur.mx/sociedadyambiente/index.php/sya/article/download/2933/1978/6560' },
      ],
    },
    {
      practica: 'Conocimiento medicinal de hongos y líquenes en los pueblos yumanos del norte de Baja California',
      periodo: 'Conocimiento tradicional de transmisión oral; documentado en entrevistas contemporáneas con hablantes en situación de extinción inminente',
      tipo: 'recoleccion',
      vigencia: 'en_retroceso',
      detalle:
        'Los pueblos yumanos del norte de México documentaron el uso medicinal de 20 espécies de hongos y líquenes: 6 líquenes (principalmente Xanthoparmelia) y 14 hongos no liquenizados. El conocimiento corresponde a lenguas con hablantes en extinción inminente y a tierras ancestrales despojadas. El estudio destaca la urgencia de documentar este saber antes de su pérdida definitiva, y subraya el vínculo entre extinción lingüística y extinción del conocimiento ecológico local.',
      fuentes: [
        { label: 'Bautista-González et al. (2022) — Traditional knowledge of medicinal mushrooms and lichens of Yuman peoples in Northern Mexico, Philos Trans R Soc Lond B', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9339201/' },
      ],
    },
  ],
  tehuacan_cuicatlan_matorral: [
    {
      practica: 'Manejo histórico del agua en Tehuacán-Cuicatlán',
      periodo: 'Desarrollado durante milenios dentro de una secuencia de adaptación humana de más de 12.000 años',
      tipo: 'agua',
      vigencia: 'historica',
      detalle:
        'El paisaje conserva canales, pozos, acueductos, represas y terrazas que documentan respuestas prolongadas a la escasez de agua y a la domesticación de plantas. La combinación de captación, conducción y nivelación ofrece principios de diseño para ambientes áridos, pero cada elemento pertenece a secuencias y sociedades distintas y no debe presentarse como un único sistema inmutable de 12.000 años.',
      fuentes: [
        { label: 'UNESCO World Heritage Centre — Tehuacán-Cuicatlán Valley', url: 'https://whc.unesco.org/en/list/1534/' },
      ],
    },
    {
      practica: 'Milpa con cactáceas columnares en el Valle de Tehuacán',
      periodo: 'Sistema documentado como vigente al momento de la publicación en 2013',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'En el Valle Semiárido de Tehuacán-Cuicatlán, productores integran cactáceas columnares —nopalli (Opuntia pilifera) y chichipe (Polaskia chichipe)— en sistemas policultivos con maíz y frijol y en solares peridomésticos. Las cactáceas delimitan parcelas, producen fruto y forraje en condiciones de aridez extrema donde la mayoría de los frutales no prospera, y su presencia en el paisaje es evidencia de siglos de selección local de plantas. Tehuacán es reconocido como uno de los centros históricos de domesticación de cactáceas útiles en Mesoamérica.',
      fuentes: [
        { label: 'Moreno-Calles, Toledo y Casas (2013) — Los sistemas agroforestales tradicionales de México: una aproximación biocultural, Botanical Sciences 91(4)', url: 'https://www.scielo.org.mx/scielo.php?script=sci_arttext&pid=S2007-42982013000400001' },
      ],
    },
    {
      practica: 'Agrosilviculturas tradicionales que conservan la diversidad vegetal nativa en el Valle de Tehuacán-Cuicatlán',
      periodo: 'Documentado en 30 sistemas agroforestales de cinco ecosistemas del Valle de Tehuacán-Cuicatlán; publicado en 2024',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'Rendón-Sandoval, Moreno-Calles y colaboradores (2024) evaluaron treinta sistemas agroforestales en cinco ecosistemas del Valle de Tehuacán-Cuicatlán y encontraron que conservan aproximadamente el 68 % de la riqueza de plantas nativas de la vegetación natural adyacente. Los sistemas incluyen milpas con cactáceas columnares, huertos con mezquite, bordas y vergeles en los que la integración de especies silvestres útiles es estructural y no incidental. El estudio muestra que la alta diversidad de los agroecosistemas tradicionales de Tehuacán es resultado de décadas de selección activa de plantas nativas por los productores; para el diseño predial en el matorral semiárido, orienta a conservar y multiplicar las especies de mayor valor de uso en lugar de reemplazarlas por variedades comerciales.',
      fuentes: [
        { label: 'Rendón-Sandoval et al. (2024) — Agrosilviculturas tradicionales y diversidad vegetal nativa del Valle de Tehuacán-Cuicatlán, Botanical Sciences 102(3)', url: 'https://www.scielo.org.mx/scielo.php?script=sci_arttext&pid=S2007-42982024000300898' },
      ],
    },
  ],
  oaxaca_sierras_bosques_comunales: [
    {
      practica: 'Manejo forestal comunitario zapoteco en Capulálpam',
      periodo: 'Desde 1981; cambio de método silvícola en 1993 y continuidad documentada',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'La comunidad forestal zapoteca de Capulálpam de Méndez estableció manejo comunitario al terminar la concesión industrial y luego adoptó selección en grupos y árboles semilleros, acompañados por monitoreo permanente. La experiencia permite pensar mosaicos de corta, regeneración y seguimiento en bosques mixtos, pero sus reglas comunales, inventarios y decisiones no son sustituibles por un turno forestal genérico.',
      fuentes: [
        { label: 'Ramírez Santiago et al. (2019) — Efectos del aprovechamiento forestal en la estructura y diversidad de rodales mixtos en la Sierra Juárez de Oaxaca, Madera y Bosques 25(3)', url: 'https://www.scielo.org.mx/scielo.php?pid=S1405-04712019000300203&script=sci_arttext' },
      ],
    },
    {
      practica: 'Sistemas agroforestales zapotecos: solar, cafetal y milpa en Las Delicias',
      periodo: 'Documentados como vigentes en 2020 en comunidad zapoteca de la Sierra Juárez',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'En la comunidad zapoteca de Las Delicias, Sierra Juárez de Oaxaca, el registro etnobotánico identifica el solar peridoméstico, el cafetal de sombra y la milpa como los tres sistemas agroforestales principales. Cada uno cumple funciones distintas y complementarias: el solar concentra especies medicinales, frutales y condimentarias cerca de la casa; el cafetal mantiene diversidad arbórea con ingreso monetario; la milpa asegura la base alimentaria. El estudio documenta que el conjunto provee alimento a la familia y complementa el ingreso, lo que sustenta el diseño de predios que articulan los tres estratos en lugar de especializarse en uno solo.',
      fuentes: [
        { label: 'Pascual-Mendoza et al. (2020) — Sistemas agroforestales de una comunidad zapoteca de la Sierra Norte de Oaxaca, Botanical Sciences 98(1)', url: 'https://scielo.org.mx/scielo.php?script=sci_arttext&pid=S2007-42982020000100128' },
      ],
    },
    {
      practica: 'Conservación de diversidad de maíz criollo en Los Loxicha',
      periodo: 'Práctica en uso al momento del estudio; las variedades llevan generaciones de selección local',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'En cinco municipios zapotecos de la Sierra Sur de Oaxaca (Los Loxicha), agricultores conservan treinta y seis variedades tradicionales de maíz que corresponden a diez razas agronómicas, el veinte por ciento de las razas reportadas para todo México. Las variedades circulan mediante selección de semilla propia, trueque y compra entre productores vecinos; ese flujo génico entre parcelas es el mecanismo que genera y mantiene la diversidad in situ. El registro sitúa a los sistemas milperos de la Sierra Sur entre los bancos genéticos en uso más robustos del país.',
      fuentes: [
        { label: 'Rendón-Aguilar et al. (2015) — Diversidad de maíz en la sierra sur de Oaxaca, México: conocimiento y manejo tradicional, Polibotánica 39', url: 'https://www.scielo.org.mx/scielo.php?script=sci_arttext&pid=S1405-27682015000100009' },
      ],
    },
  ],
  selva_maya_yucatan: [
    {
      practica: 'Milpa maya peninsular Ich Kool',
      periodo: 'Desde hace más de 3.500 años; continúa en uso',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'Familias mayas de la península de Yucatán mantienen una policultura de maíz y especies asociadas dentro de un mosaico de cultivo, descanso y sucesión forestal. El sistema conserva semillas y distribuye riesgo frente a suelos kársticos someros y lluvias variables; cualquier adaptación debe preservar el ciclo territorial completo y la autoría maya, no copiar sólo la asociación de cultivos.',
      fuentes: [
        { label: 'FAO GIAHS — Ich Kool, Mayan Milpa System', url: 'https://www.fao.org/giahs/giahs-around-the-world/mexico-ich-kool-mayan-milpa-system/en' },
      ],
    },
    {
      practica: 'Meliponicultura maya (ko\'olel kaab)',
      periodo: 'Actividad ancestral; documentada en vías de desaparición en Campeche (2018)',
      tipo: 'recoleccion',
      vigencia: 'en_retroceso',
      detalle:
        'La cría de la abeja sin aguijón ko\'olel kaab (Melipona beecheii) es una práctica ancestral maya documentada en Campeche que retrocede por la introducción de la abeja europea y el cambio en el uso del suelo. Las colmenas se mantienen en troncos tallados dentro del solar y producen miel con propiedades medicinales distintas a las de la abeja africanizada. La polinización que genera ko\'olel kaab es funcional para varias plantas del huerto y del monte bajo, lo que la convierte en un componente productivo del sistema familiar más allá del producto cosechado directamente.',
      fuentes: [
        { label: 'Pat Fernández et al. (2018) — Condición y perspectivas de la meliponicultura en comunidades mayas de la reserva de la biósfera Los Petenes, Estudios de Cultura Maya 52', url: 'https://www.scielo.org.mx/scielo.php?script=sci_arttext&pid=S0185-25742018000200227' },
      ],
    },
    {
      practica: 'Solar maya como agroecosistema de soberanía alimentaria',
      periodo: 'Sistema prehispánico; documentado como vigente en Yucatán en 2022',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'Familias mayas de la Península de Yucatán mantienen solares que combinan maíz, calabaza, chile habanero, plantas medicinales, árboles frutales y animales domésticos en un espacio adyacente a la casa. La gestión es principalmente femenina y el conocimiento se transmite en la práctica cotidiana; el solar provee una diversidad de alimentos y medicinas que el mercado formal raramente ofrece a la misma escala local. Es además reservorio de semillas criollas y de saberes sobre plantas del monte sin otro lugar de custodia formal; su continuidad depende de la disponibilidad de tiempo femenino y del acceso a la tierra.',
      fuentes: [
        { label: 'Cabrera-Pacheco (2022) — La (re)producción de las tradiciones agroalimentarias en los solares mayas de la Península de Yucatán, Estudios Sociales 32(60)', url: 'https://www.scielo.org.mx/scielo.php?script=sci_arttext&pid=S2395-91692022000200120' },
      ],
    },
  ],

  bosque_mesofilo_montana: [
    {
      practica: 'Cafetal diversificado bajo sombra',
      periodo: 'Desde fines del siglo XVIII en México; expansión regional durante los siglos XIX y XX',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'La documentación de CONABIO sitúa la introducción del café a fines del siglo XVIII y describe cafetales diversificados bajo sombra entreverados con bosque mesófilo. El dosel amortigua sol y lluvia, conserva humedad y mantiene continuidad arbórea en laderas; el contraste importante es con plantaciones a pleno sol, que eliminan esa función.',
      fuentes: [
        { label: 'CONABIO — Cien casos de éxito: Cafetales y biodiversidad', url: 'https://www.biodiversidad.gob.mx/pais/cien_casos/pdf/Cien%20casos.pdf' },
      ],
    },
    {
      practica: 'Agroecosistema rotacional totonaco de vainilla',
      periodo: 'Desde mediados del siglo XVIII hasta la década de 1970; documentado como histórico',
      tipo: 'cultivo',
      vigencia: 'historica',
      detalle:
        'En el norte de Veracruz, agricultores totonacos alternaron ciclos de milpa de dos a cuatro años con plantaciones de vainilla de diez a veinte años; la vainilla precisaba la sombra que sólo ofrecía el bosque mesófilo intervenido con moderación. La rotación distribuía trabajo e ingreso en el tiempo y mantenía cobertura arbórea entre cultivos. Este sistema sostuvo la condición de México como principal productor mundial de vainilla hasta la década de 1970, cuando la vainilla sintética y el cambio en el uso del suelo redujeron las plantaciones tradicionales totonacan.',
      fuentes: [
        { label: 'García-Mendoza, Velasco-Velasco y Gallardo-López (2025) — Rotational management of vanilla agroecosystems by Totonac farmers in Veracruz, Mexico, Ecology and Society 31(1): art.7', url: 'https://ecologyandsociety.org/vol31/iss1/art7/' },
      ],
    },
    {
      practica: 'Aprovechamiento estacional de hongos silvestres comestibles en las tierras altas de Chiapas',
      periodo: 'Documentado en comunidades de las tierras altas de Chiapas; publicado en 2021',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'Ruan-Soto, Cifuentes, Garibay-Orijel y Caballero (2021) compararon la disponibilidad y los patrones de aprovechamiento de hongos silvestres entre tierras altas —bosque mesófilo y bosque de pino-encino— y tierras bajas de Chiapas. Las tierras altas presentaron mayor riqueza de etnotaxones (35 especies reconocidas localmente) y mayor biomasa disponible, lo que explica estrategias de recolección más intensivas y un calendario de aprovechamiento más extendido que en las tierras bajas. La fuente documenta que el conocimiento fúngico local es preciso en identificación, estacionalidad y hábitat, y que las comunidades serranas articulan la recolección de hongos con otros usos del bosque en un mismo ciclo anual; para el diseño predial, orienta a mantener la diversidad de substratos y la continuidad del dosel como condición para que los sistemas de recolección fúngica locales sigan siendo viables.',
      fuentes: [
        { label: 'Ruan-Soto, Cifuentes, Garibay-Orijel y Caballero (2021) — Comparación de la disponibilidad de hongos comestibles en tierras altas y bajas de Chiapas y sus implicaciones en estrategias de aprovechamiento, Acta Botánica Mexicana 128', url: 'https://www.scielo.org.mx/scielo.php?script=sci_arttext&pid=S0187-71512021000100103' },
      ],
    },
  ],
  bosque_tropical_seco_mesoamericano: [
    {
      practica: 'Milpa maya peninsular como mosaico agroforestal',
      periodo: 'Más de 3.500 años hasta la actualidad',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'Agricultores mayas peninsulares asocian maíz, frijol, calabaza y otras especies, y alternan parcelas cultivadas con vegetación secundaria en recuperación. El barbecho forestal devuelve biomasa y nutrientes a suelos kársticos someros y pobres, mientras la diversidad de parcelas distribuye el riesgo frente a huracanes, incendios y variabilidad de lluvias.',
      fuentes: [
        { label: 'FAO GIAHS — Ich Kool: Mayan milpa of the Yucatan peninsula', url: 'https://www.fao.org/giahs/giahs-around-the-world/mexico-ich-kool-mayan-milpa-system/en' },
      ],
    },
    {
      practica: 'Manejo y domesticacion del jicaro (Crescentia cujete) para utensilios rituales y cotidianos en la Peninsula de Yucatan',
      periodo: 'Precolombino, vigente',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'Comunidades mayas de la Peninsula de Yucatan distinguen cuatro variedades de jicaro (morfotipo silvestre uas y tres domesticados: luch, sac luch y yaax luch), propagan clonalmente las domesticadas por estacas en huertos de traspatio (solar) y seleccionan activamente por redondez y tamano del fruto. Los cuencos de jicaro se usan en la ceremonia de peticion de lluvia ch\'a chaak para servir saka\' y balche\', para consumo cotidiano de pozol y chocolate, y el 42,5 % de los entrevistados los comercializa en Dia de Muertos.',
      fuentes: [
        { label: 'Aguirre-Dugua et al. (2013) — Phenotypic differentiation between wild and domesticated varieties of Crescentia cujete and culturally relevant uses in the Yucatan Peninsula. J Ethnobiology Ethnomedicine 9:76', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3842825/' },
      ],
    },
  ],
  balsas_jalisco_bosques_secos: [
    {
      practica: 'Cultivo y transformación integral del agave',
      periodo: 'Al menos dos mil años; destilación de tequila desde el siglo XVI',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'En los valles y laderas del volcán de Tequila se cultiva agave, una perenne resistente a la sequía cuya piña se fermenta y cuyas fibras se destinaban a textiles. La cultura de Teuchitlán también construyó terrazas agrícolas entre 200 y 900 d. C.; el paisaje productivo continuó luego con bebidas fermentadas y, desde el siglo XVI, tequila destilado.',
      fuentes: [
        { label: 'UNESCO World Heritage Centre — Agave Landscape and Ancient Industrial Facilities of Tequila', url: 'https://whc.unesco.org/en/list/1209' },
      ],
    },
  ],
  manglares_mexico: [
    {
      practica: 'Corrales móviles de ramas de mangle para pesca estuarina',
      periodo: 'Documentada entre 1602 y 1605',
      tipo: 'recoleccion',
      vigencia: 'historica',
      detalle:
        'Pescadores nativos de Marismas Nacionales trenzaban ramas de mangle para formar corrales móviles que atravesaban los canales del estuario. El obispo Alonso de la Mota y Escobar los describió entre 1602 y 1605 junto con lo que sostenían: ostras, camarones, mojarras, lisas y pámpanos. Las capturas abundantes podían malograrse cuando quedaban atrapados tiburones grandes o cocodrilos, que rompían la estructura con la cola y liberaban el pescado.',
      fuentes: [
        { label: 'Rubio-Cisneros, Aburto-Oropeza, Jackson y Ezcurra (2017) — Coastal Exploitation Throughout Marismas Nacionales Wetlands in Northwest Mexico, Tropical Conservation Science 10', url: 'https://journals.sagepub.com/doi/10.1177/1940082917697261' },
      ],
    },
  ],
  sonora_sinaloa_bosque_seco_desierto: [
    {
      practica: 'Canales y riego de escorrentía en el desierto de Sonora',
      periodo: 'Agricultura regional desde hace unos 3.000 años; canales hohokam abandonados hacia el siglo XV',
      tipo: 'agua',
      vigencia: 'historica',
      detalle:
        'Los hohokam construyeron grandes redes de canales en valles fluviales como el Gila, mientras otros agricultores tempranos sembraban junto a los cauces para captar la escorrentía de la estación de lluvias: el riego que los tohono o’odham llaman Ak-Chin. Ambos sistemas concentraban agua breve y espacialmente dispersa para sostener cultivos en un ambiente desértico de lluvias variables.',
      fuentes: [
        { label: 'U.S. National Park Service — Sonoran Desert Network Ecosystems', url: 'https://www.nps.gov/im/sodn/ecosystems.htm' },
      ],
    },
  ],
  chiapas_bosques_montanos: [
    {
      practica: 'Milpa tzeltal articulada con el ch’ulel del maíz',
      periodo: 'Documentada mediante trabajo etnográfico entre marzo y julio de 2013; vigente al momento del estudio',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'En cuatro comunidades tzeltales de Tenejapa, la milpa y el maíz se documentan como práctica agrícola y como parte de una relación ritual con cerros, manantiales, semillas y cosechas. El estudio presenta al campesino u «hombre de cultivo» como cuidador y generador de abundancia, y registra la persistencia de esa integración entre práctica, reproducción de lo vivo y representación simbólica. La fuente sirve para mantener unida la dimensión productiva y cultural de la milpa, pero no ofrece una prescripción agronómica trasladable sin consulta comunitaria.',
      fuentes: [
        { label: 'D’Alessandro y González (2017) — La práctica de la milpa, el ch’ulel y el maíz como elementos articuladores de la cosmovisión sobre la naturaleza entre los tzeltales de Tenejapa, Estudios de Cultura Maya 50', url: 'https://www.scielo.org.mx/scielo.php?lng=es&nrm=iso&pid=S0185-25742017000200271&script=sci_arttext_plus&tlng=es' },
      ],
    },
    {
      practica: 'Cafetales de sombra con diversidad arbórea en Chiapas',
      periodo: 'Documentados en 2025 en fincas de la región cafetalera de Chiapas',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'Cafetales de Chiapas que se superponen con bosque mesófilo y selva mediana conservan ciento cuarenta y seis especies arbóreas como sombra, distribuidas según la elevación y el tipo de bosque circundante. Los sistemas en contacto directo con bosque mesófilo muestran la mayor diversidad arbórea y funcionan como corredor biológico en paisajes fragmentados. El estudio documenta que la sombra diversa no es un subproducto marginal sino una condición estructural del cafetal chiapaneco que mantiene cobertura de dosel y reservorios de carbono dentro de la lógica productiva familiar.',
      fuentes: [
        { label: 'Verdugo Morales et al. (2025) — Riqueza de especies y diversidad arbórea en un gradiente altitudinal en cafetales de Chiapas, Revista Mexicana de Ciencias Forestales 16(88)', url: 'https://www.scielo.org.mx/scielo.php?script=sci_arttext_plus&pid=S2007-11322025000200148&lng=es&tlng=es&nrm=iso' },
      ],
    },
    {
      practica: 'Farmacopea vegetal del pueblo Chol en los bosques montanos de Chiapas',
      periodo: 'Documentado con curanderos choles de Tila, bosques montanos del norte de Chiapas, México; publicado en 2023',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'Rejón-Orantes, Sánchez-Cartela, Gutiérrez-Sarmiento y colaboradores (2023) documentaron 35 especies de plantas medicinales usadas por curanderos choles de Tila —municipio enclavado en los bosques montanos del norte de Chiapas— para afecciones principalmente gastrointestinales, antiinflamatorias y febriles. El estudio registra los preparados (decocciones, infusiones, baños), las partes utilizadas y la procedencia de las plantas, que incluye el huerto doméstico, el monte bajo y el bosque secundario. La farmacopea chol es activa en comunidades donde la consulta médica formal tiene acceso limitado; para el diseño predial en bosques montanos de Chiapas, la fuente orienta a integrar en franjas de borde o en el huerto las especies medicinales de mayor demanda local como condición de acceso y autonomía sanitaria.',
      fuentes: [
        { label: 'Rejón-Orantes et al. (2023) — Ethnobotany of medicinal plants used in the Chol ethnic group from Tila, Chiapas, Mexico, Polibotánica 56', url: 'https://www.scielo.org.mx/scielo.php?script=sci_arttext&pid=S1405-27682023000200249' },
      ],
    },
  ],
  sierras_madre_pino_encino: [
    {
      practica: 'Recolección rarámuri de plantas del bosque según uso y conocimiento local',
      periodo: 'Trabajo de campo entre 2002 y 2004; vigente al momento del estudio',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'En Cuiteco, Sierra Tarahumara, campesinos rarámuri participaron en recorridos, reuniones y entrevistas sobre plantas de bosque de pino, pino-encino, vegetación secundaria, ribera, barbechos, parcelas y huertos. El estudio registró una división de tareas: las mujeres reunían principalmente plantas medicinales y comestibles, y los hombres materiales para bienes domésticos, leña y construcción, sin diferencia general de conocimiento entre ambos. La ficha debe conservar esa autoría comunitaria y la diversidad interna; no reducir el saber rarámuri a una lista botánica indiferenciada.',
      fuentes: [
        { label: 'Camou-Guerrero, Reyes-García, Martínez-Ramos y Casas (2008) — Knowledge and Use Value of Plant Species in a Rarámuri Community: A Gender Perspective for Conservation, Human Ecology 36(2): 259-272 (copia íntegra reproducida en la tesis doctoral del primer autor, UNAM)', url: 'https://tesiunamdocumentos.dgb.unam.mx/ptd2008/octubre/0634436/0634436_A1.pdf' },
      ],
    },
    {
      practica: 'Etnobotanica de Rayones, Nuevo León: uso medicinal y alimentario de plantas de la Sierra Madre Oriental',
      periodo: 'Documentado en 110 entrevistas a residentes de Rayones; práctica con continuidad cultural',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'En Rayones, municipio de la Sierra Madre Oriental en Nuevo León, 110 entrevistas documentaron 252 especies vegetales de 228 géneros y 91 familias. El uso más frecuente es medicinal (136 especies), seguido de alimentario. Asteraceae y Fabaceae concentran mayor diversidad. Agave y Opuntia son los géneros de mayor utilidad. Las mujeres conocen más plantas medicinales; los hombres, más especies leñosas y de construcción.',
      fuentes: [
        { label: 'Estrada-Castillón et al. (2014) — Ethnobotany in Rayones, Nuevo León, México, J Ethnobiol Ethnomed', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4237796/' },
      ],
    },
  ],
  veracruz_tabasco_selvas_humedales: [
    {
      practica: 'Campos elevados con gestión hidráulica comunitaria',
      periodo: 'Período Clásico mesoamericano',
      tipo: 'agua',
      vigencia: 'historica',
      detalle:
        'La teledetección en la cuenca de Tlalixcoyan, Veracruz, identificó unas 15.000 hectáreas de campos elevados conectados con grupos de plazas cívico-ceremoniales. Por su escala, los autores proponen cooperación local y descentralizada para construir y mantener recursos hidráulicos y agrícolas comunes, más allá de una sola familia o linaje. Es una hipótesis sustentada en patrones lidar que aún requiere pruebas de campo para sus detalles organizativos.',
      fuentes: [
        { label: 'Stoner, Stark, VanDerwarker y Urquhart (2021) — Between land and water: Hydraulic engineering in the Tlalixcoyan basin, Veracruz, Mexico, Journal of Anthropological Archaeology 61: 101264 (resumen y conclusiones destacadas públicos; el texto completo es de pago)', url: 'https://www.sciencedirect.com/science/article/abs/pii/S0278416520302373' },
      ],
    },
    {
      practica: 'Procesamiento artesanal chontal del cacao en la Chontalpa',
      periodo: 'Documentado como vigente en Jalpa de Méndez y Centro, Tabasco',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'En la Chontalpa, Tabasco, familias chontales producen chocolate artesanal casero mediante fermentación de las semillas, secado al sol, tostado en comal de barro y molienda tradicional del cacao (Theobroma cacao L.). La fermentación local preserva microbiomas y aromas que el procesamiento industrial no puede reproducir; el producto circula como alimento y como recurso ceremonial dentro de la economía familiar. La fuente vincula la práctica a una herencia de la cultura olmeca, aunque señala que el chocolate artesanal compite en desventaja con el chocolate industrializado importado.',
      fuentes: [
        { label: 'Córdova Lázaro et al. (2018) — Chocolate casero tradicional en la región de la Chontalpa Tabasco, México: actores y saberes locales, Estudios Sociales 28(52)', url: 'https://www.scielo.org.mx/scielo.php?script=sci_arttext&pid=S2395-91692018000100005' },
      ],
    },
    {
      practica: 'Agroecosistemas multiestrato totonacos y resiliencia biocultural en el Totonacapan veracruzano',
      periodo: 'Documentado en agroecosistemas del Totonacapan veracruzano; publicado en 2019',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'Cuevas Coeto, Vera Castillo y Cuevas Sánchez (2019) evaluaron con quince indicadores de resiliencia ecológica y cultural los agroecosistemas totonacos del Totonacapan, incluyendo la milpa, el huerto familiar con vainilla, los sistemas de frijol y chile. El trabajo concluye que mayor adhesión al legado biocultural totonaca correlaciona con mayor resiliencia: los sistemas que mantienen la milpa como base, la vainilla dentro del huerto y la diversidad de cultivos son más estables frente a perturbaciones que los que adoptaron variedades mejoradas o monocultivos. La fuente es relevante porque documenta directamente la Totonacapan veracruzana, cuna de la vainilla, y muestra que la resiliencia no depende de un componente aislado sino de la articulación de los tres sistemas en el paisaje familiar.',
      fuentes: [
        { label: 'Cuevas Coeto, Vera Castillo y Cuevas Sánchez (2019) — Resiliencia y sostenibilidad de agroecosistemas tradicionales de México: Totonacapan, Revista Mexicana de Ciencias Agrícolas 10(1)', url: 'https://www.scielo.org.mx/scielo.php?script=sci_arttext&pid=S2007-09342019000100165' },
      ],
    },
  ],
  // ── Centroamérica ─────────────────────────────────────────────────────────────
  corredor_seco_centroamericano: [
    {
      practica: 'Sistema agroforestal Quesungual sin quema',
      periodo: 'Documentado en Quesungual en 1992; ampliamente adoptado entre 1995 y 1998 y vigente al cierre del informe',
      tipo: 'suelo',
      vigencia: 'en_uso',
      detalle:
        'Agricultores del sur de Lempira conservan y podan árboles dentro de parcelas de maíz, sorgo y frijol, acomodan el rastrojo pendiente abajo y preparan el terreno a mano sin quemarlo. El sistema reduce erosión y evaporación y mejora la infiltración y la humedad del suelo; debe adaptarse a la composición arbórea y a las reglas locales en lugar de reducirse a una lista fija de especies.',
      fuentes: [
        { label: 'FAO — The Quesungual slash and mulch agroforestry system', url: 'https://www.fao.org/4/Y5030E/y5030e19.htm' },
      ],
    },
    {
      practica: 'Meliponicultura ancestral con jicote (Melipona beecheii) en el corredor seco de Nicaragua',
      periodo: 'Precolombino, vigente',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'En el municipio de El Sauce (Leon, Nicaragua, zona seca del Pacifico norte), 56 apicultores practican la crianza de seis especies de abejas nativas sin aguijon: principalmente Melipona beecheii (jicote estrella) y Tetragonisca angustula (marielita), alojadas en cajas rusticas (73 % de las colmenas). La miel se destina al consumo familiar y uso medicinal. El estudio caracteriza la practica como parte de la cultura ancestral de Nicaragua, heredada de los pueblos indigenas mesoamericanos que sacralizaban estas abejas.',
      fuentes: [
        { label: 'Lopez-Perez et al. — Caracterizacion de la meliponicultura en El Sauce, Leon, Nicaragua. Universitas UNAN-Leon 16(1)', url: 'https://doi.org/10.5377/universitas.v16i1.19073' },
      ],
    },
  ],
  bosque_atlantico_mosquitia: [
    {
      practica: 'Cacao agroforestal con sombra diversa en Siuna',
      periodo: 'En uso; documentado en quince fincas en 2025',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'Productores de El Hormiguero, Siuna, manejan cacao con árboles frutales, maderables y leguminosos y ajustan progresivamente la sombra mediante conocimiento local. La combinación de varios estratos, injertos o clones y cobertura arbórea ofrece una referencia para amortiguar calor y lluvia, pero el registro corresponde a quince fincas y no autoriza extrapolar una identidad étnica ni una receta única a toda la Mosquitia.',
      fuentes: [
        { label: 'AGRIS — Estructura arbórea y conocimiento local sobre manejo de sombra en sistemas agroforestales con cacao', url: 'https://agris.fao.org/search/en/providers/125479/records/6995a389e6c33ba92ad64a94' },
      ],
    },
    {
      practica: 'Pesca artesanal de tortuga verde (Chelonia mydas) con redes sobre sleeping rocks por comunidades Miskitu',
      periodo: 'Precolombino, vigente; cuantificado 1991-2011',
      tipo: 'recoleccion',
      vigencia: 'en_retroceso',
      detalle:
        'Los pescadores Miskitu de la Mosquitia caribena de Nicaragua operan redes de malla grande sobre afloramientos rocosos submarinos —sleeping rocks— donde las tortugas verdes regresan al atardecer a descansar tras el pastoreo diurno; las redes se revisan al amanecer. La pesca fue historicamente estacional y combinada con agricultura y caza, cumpliendo obligaciones de reciprocidad comunitaria. Entre 1991 y 2011, 14 sitios de desembarco registraron mas de 171.000 tortugas capturadas, primera cuantificacion del sistema a escala regional.',
      fuentes: [
        { label: 'Lagueux et al. (2014) — Artisanal Green Turtle Fishery of Caribbean Nicaragua: Catch Rates and Trends, 1991-2011. PLOS ONE 9(4):e94667', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3989241/' },
      ],
    },
  ],
  selva_maya_peten_yucatan: [
    {
      practica: 'Concesiones forestales comunitarias de la Reserva de Biosfera Maya',
      periodo: 'Desde 1990; manejo comunitario vigente al momento de la publicación',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'Colectivos comunitarios organizados junto con ACOFOP y CONAP manejan concesiones forestales en la Reserva de Biosfera Maya mediante patrullaje, monitoreo, prevención de incendios y aprovechamiento regulado. El modelo vincula medios de vida y conservación a escala de paisaje, pero es una institucionalidad contemporánea del Petén y no debe etiquetarse automáticamente como práctica maya ancestral.',
      fuentes: [
        { label: 'UNESCO — Reserva de Biosfera Maya, un referente latinoamericano', url: 'https://www.unesco.org/es/articles/reserva-de-biosfera-maya-un-referente-latinoamericano-un-ejemplo-al-mundo' },
      ],
    },
    {
      practica: 'Recolección comunitaria de xate, chicle y pimienta en el Petén',
      periodo: 'Extracción documentada desde hace treinta a setenta años en la Reserva de Biosfera Maya',
      tipo: 'recoleccion',
      vigencia: 'en_retroceso',
      detalle:
        'Comunidades del Petén guatemalteco han recolectado durante generaciones xate (Chamaedorea elegans y C. oblongata para exportación floral), chicle (Manilkara zapota, base del chicle natural) y pimienta negra (Pimenta dioica) en la Reserva de Biosfera Maya. Los tres productos entran en decline por sobreexplotación, lo que motivó la transición hacia concesiones forestales comunitarias como mecanismo regulador del acceso. La FAO documenta que la combinación de extracción regulada y reforestación dentro de la concesión ofrece una alternativa al desmonte para comunidades que dependen económicamente del bosque.',
      fuentes: [
        { label: 'FAO Non-Wood News (1997) — Non-timber forest products in the Petén, Guatemala: xate, chicle and allspice', url: 'https://www.fao.org/4/w7700e/W7700e05.htm' },
      ],
    },
    {
      practica: 'Meliponicultura maya como práctica biocultural y de manejo de biodiversidad en la Península de Yucatán',
      periodo: 'Práctica de raíces prehispánicas; analizada en contextos contemporáneos de conflicto territorial en Yucatán hacia 2021',
      tipo: 'recoleccion',
      vigencia: 'en_retroceso',
      detalle:
        'López Barreto (2021) analiza la meliponicultura —cría de abejas nativas sin aguijón, principalmente Melipona beecheii (Xunancab o Xunan Kab)— como práctica biocultural maya de raíces prehispánicas que articula la defensa territorial en la Península de Yucatán. El artículo documenta el retroceso de la práctica por la sustitución de la abeja melífera europea y el cambio en el uso del suelo, y examina dos conflictos ambientales en los que comunidades mayas utilizaron la meliponicultura como argumento de defensa de su territorio y su sistema productivo. La práctica mantiene colmenas en troncos tallados dentro del solar o en el monte, genera miel con propiedades medicinales reconocidas y provee servicios de polinización a las plantas del huerto y del bosque; para el diseño predial, la fuente ilustra cómo una especie nativa de polinizador puede ser al mismo tiempo fuente de alimento, medicina y vínculo cultural, y orienta a conservar el monte bajo y la diversidad floral que la sostiene.',
      fuentes: [
        { label: 'López Barreto (2021) — La decolonialidad como alternativa para la conservación de la biodiversidad: el caso de la meliponicultura en la Península de Yucatán, Península 16(1)', url: 'https://www.scielo.org.mx/scielo.php?script=sci_arttext&pid=S1870-57662021000100029' },
      ],
    },
  ],
  talamanca_caribe_sur: [
    {
      practica: 'Cacao agroforestal bribri y cabécar',
      periodo: 'En uso y documentado en 305 fincas en 2003; manual comunitario publicado en 2015',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'Fincas bribri y cabécar de Talamanca combinan cacao y banano con árboles de sombra frutales, leguminosos y maderables en dos o tres estratos, además de bosque, huertos y protección de quebradas. La estructura ofrece cobertura y diversidad productiva, pero el diseño debe partir del conocimiento y de las decisiones familiares indígenas, no de una densidad de sombra trasladada mecánicamente.',
      fuentes: [
        { label: 'AGRIS — Diagnóstico agroforestal de fincas cacaoteras Bribri y Cabécar', url: 'https://agris.fao.org/search/en/providers/124212/records/69b95c8cce5e0ae4f87879a4' },
        { label: 'FAO Family Farming — Manual de Prácticas Ancestrales Bribri y Cabecar', url: 'https://www.fao.org/family-farming/detail/en/c/1755144/' },
      ],
    },
    {
      practica: 'Manejo de plantas útiles en cacaotales Bribri y Cabécar',
      periodo: 'Documentado en 2003 con 180 participantes indígenas de Talamanca',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'Familias Bribri y Cabécar de Talamanca conservan doscientas ochenta y tres especies vegetales útiles dentro y alrededor de sus cacaotales, distribuidas en ocho categorías de uso que incluyen alimentación, construcción, medicina y rituales. El estudio de 2003, con ciento ochenta participantes indígenas en talleres participativos, identificó ocho especies prioritarias poco documentadas fuera del territorio —entre ellas dos palmas (Geonoma congesta e Iriartea deltoidea), tres maderables y dos lianas— que el manejo familiar conserva con criterios propios. La gestión va más allá de la estructura del cacetal como sistema agroforestal y abarca el territorio completo: parcela, monte y quebrada.',
      fuentes: [
        { label: 'Ocampo-Sanchez, R. (2004) — Plantas útiles en cacaotales Bribri y Cabécar, Talamanca, Costa Rica, Tesis MSc, CATIE, Turrialba', url: 'https://repositorio.catie.ac.cr/handle/11554/6675' },
      ],
    },
    {
      practica: 'Conservación de diversidad arbórea y faunística en cacaotales de sombra Bribri de Talamanca',
      periodo: 'Documentado en fincas Bribri de Baja Talamanca, Limón, Costa Rica; publicado en 2001',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'Guiracocha, Harvey, Somarriba, Krauss y Carrillo (2001) compararon la biodiversidad de árboles y mamíferos entre sistemas agroforestales de cacao-banano y bosques de fincas Bribri en Baja Talamanca. Los resultados muestran que los cacaotales bajo sombra diversa albergan una proporción significativa de la riqueza de mamíferos del bosque circundante, incluyendo especies frugívoras y omnívoras. La diversidad de la sombra —la combinación de frutales, leguminosos y maderables, no solo banano— es el factor que explica esa capacidad de retención faunística. Para el diseño predial en Talamanca, el estudio orienta a mantener un dosel heterogéneo de varias especies de sombra como condición para que el sistema productivo funcione también como hábitat y corredor entre parches de bosque.',
      fuentes: [
        { label: 'Guiracocha, Harvey, Somarriba, Krauss y Carrillo (2001) — Conservación de la biodiversidad en sistemas agroforestales con cacao y banano en Talamanca, Agroforestería en las Américas 8(30)', url: 'https://repositorio.catie.ac.cr/handle/11554/5948' },
      ],
    },
  ],
  darien_humedo_panama: [
    {
      practica: 'Agricultura Nainu de rotación y sucesión forestal',
      periodo: 'En uso al menos hacia 2000; la sucesión de parcela alcanza bosque secundario en veinte años o más',
      tipo: 'suelo',
      vigencia: 'en_uso',
      detalle:
        'El pueblo que la fuente denomina Kuna maneja en Narganá parcelas con árboles útiles, cereales, tubérculos y hortalizas, alternando cultivo y descanso hasta recuperar bosque secundario. La sucesión, la diversidad y el mantenimiento de cobertura en laderas distribuyen producción y restauración en el tiempo; trasladarla exige gobernanza Guna y suficiente superficie para completar el barbecho.',
      fuentes: [
        { label: 'FAO — Nainu agriculture in Panama', url: 'https://www.fao.org/fileadmin/templates/esw/esw_new/documents/SARD/good_practices_Latin_America/13_Nainu_agriculture_Panama1.pdf' },
      ],
    },
    {
      practica: 'Etnobotánica Emberá del Río Gatún: 81 especies, 206 usos medicinales, alimentarios y constructivos',
      periodo: 'Documentado en comunidades Emberá del Río Gatún, cuenca del Canal; publicado en 2020',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'Carballo, Farnum Castro y Murillo Godoy (2020) documentaron el conocimiento botánico de comunidades Emberá del Río Gatún e identificaron 81 especies con 206 usos: plantas medicinales para diabetes, afecciones respiratorias y parasitosis; frutas y vegetales cultivados y silvestres; maderas para construcción de canoas; fibras para artesanías. El estudio muestra que la comunidad mantiene un sistema de conocimiento activo que articula bosque húmedo, cultivos de roza y ribera, y que ese conocimiento varía por edad y género. Para el diseño predial en el Darién, la fuente orienta a identificar las especies de mayor índice de uso relativo y conservarlas en el sistema productivo.',
      fuentes: [
        { label: 'Carballo, Farnum Castro y Murillo Godoy (2020) — Etnobotánica Emberá del Río Gatún, Scientia 30(2): 42-59', url: 'https://www.redalyc.org/journal/6517/651769122003/html/' },
      ],
    },
    {
      practica: 'Enriquecimiento selectivo de palmas sokarjó (Oenocarpus mapora) por los Emberá de las Tierras Colectivas del río Balsas, Darién',
      periodo: 'Práctica documentada mediante análisis de fitolitos y testimonios orales; publicado en 2022',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'Kunz y colaboradores (2022) documentaron que el pueblo Emberá de las Tierras Colectivas del río Balsas (Darién) aumentó históricamente la densidad de palmas sokarjó (Oenocarpus mapora) mediante cuidado activo, mantenimiento de zonas de resguardo con restricciones de cosecha y protección de individuos seleccionados. El estudio confirma la práctica combinando análisis de fitolitos y memorias orales intergeneracionales, e identifica la custodia forestal indígena como mecanismo efectivo de secuestro de carbono equivalente o superior al de iniciativas formales de conservación. La práctica no es una domesticación, sino un enriquecimiento diferencial del bosque que aumenta la frecuencia de una especie útil sin eliminar la diversidad del dosel.',
      fuentes: [
        { label: 'Kunz et al. (2022) — Bacurú Drõa: Indigenous forest custody as a climate change mitigation option in Darién, Panama, Frontiers in Climate 4:1047832', url: 'https://www.frontiersin.org/journals/climate/articles/10.3389/fclim.2022.1047832/full' },
      ],
    },
  ],
  costa_rica_bosques_humedos_estacionales: [
    {
      practica: 'Cultivo de granos con riego manual de sequía y almacenamiento',
      periodo: 'Período Sapoá-Ometepe, 800–1550 d. C.',
      tipo: 'agua',
      vigencia: 'historica',
      detalle:
        'La síntesis arqueológica del Museo Nacional para Cañas-Liberia registra maíz, frijol, calabaza, chile y árboles frutales, con preparación por tala y quema, azadas de madera, piedra o concha y riego manual de algunos campos durante las sequías. Tras la cosecha, el grano se guardaba en lugares especiales; los sitios se concentraban cerca de cursos con mejor caudal anual dentro de una zona de bosque tropical seco en transición a húmedo. El libro distingue la evidencia arqueológica de lo informado por cronistas y no permite atribuir cada operación exclusivamente a los chorotegas.',
      fuentes: [
        { label: 'Guerrero Miranda y Solís del Vecchio (1997) — Los pueblos antiguos de la zona Cañas-Liberia del año 300 al 1500 después de Cristo, Museo Nacional de Costa Rica', url: 'https://www.museocostarica.go.cr/wp-content/uploads/Publicaciones/arqueologia/Los-pueblos-antiguos-Canas-Liberia.pdf' },
      ],
    },
    {
      practica: 'Cultivo y conservación de 6 variedades nativas de frijol Chorotega (territorio Matambú)',
      periodo: 'Variedades conservadas por agricultores Chorotega del territorio Matambú, Nicoya; publicado en 2026',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'Campo-Molina y colaboradores (2026) documentaron el cultivo de seis variedades nativas de frijol (Phaseolus vulgaris) en el territorio Chorotega de Matambú, Nicoya: Mantequilla, Nica, Revuelto, Sesenteno, Turrialba y Vaina Blanca. Cada variedad tiene ciclo, textura y uso culinario diferenciado; las familias guardan semilla propia entre cosechas y seleccionan los granos de mejor forma. El estudio las registra como práctica de soberanía alimentaria activa en un territorio indígena donde el frijol es base de la dieta y marcador de identidad cultural Chorotega.',
      fuentes: [
        { label: 'Campo-Molina et al. (2026) — Variedades nativas de frijol del territorio Chorotega Matambú, Revista Tecnología en Marcha 39(2)', url: 'https://revistas.tec.ac.cr/index.php/tec_marcha/article/view/8104' },
      ],
    },
    {
      practica: 'Fincas cacaoteras Bribri y Cabécar de Talamanca: 283 especies útiles en sistemas agroforestales de cacao orgánico',
      periodo: 'Sistema tradicional documentado en 305 fincas activas de Talamanca, Costa Rica',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'El repositorio del CATIE documenta que las fincas indígenas Bribri y Cabécar en la región de Talamanca integran 283 especies de plantas útiles en los sistemas agroforestales de cacao orgánico: medicinales, alimentarias, maderables y ornamentales distribuidas en distintos estratos del dosel. El manejo tradicional del sombreado, la rotación de suelo y la selección de clones locales de cacao mantiene diversidad funcional en el sistema y provee servicios ecosistémicos sin insumos sintéticos. La documentación en 305 fincas activas permite identificar qué especies son compartidas entre familias y cuáles son de conservación más restringida, informando así el diseño de corredores y huertos peridomésticos en nuevos territorios.',
      fuentes: [
        { label: 'CATIE — Plantas útiles en las fincas cacaoteras de indígenas Bribri y Cabécar de Talamanca, Costa Rica', url: 'https://repositorio.catie.ac.cr/handle/11554/6675' },
      ],
    },
  ],
  manglares_centroamericanos: [
    {
      practica: 'Concentración de salmuera y cocción de sal en cocinas de manglar',
      periodo: 'Economía costera maya entre 600 a. C. y 1500 d. C.; salinas excavadas principalmente del Clásico',
      tipo: 'recoleccion',
      vigencia: 'historica',
      detalle:
        'En las salinas de Paynes Creek, sur de Belice, productores mayas vertían agua a través de sedimento salino para enriquecer la salmuera y reducir tiempo de hervor y consumo de leña. Después la hervían en vasijas sobre fuego dentro de cocinas de postes y techo vegetal; la turba de mangle rojo preservó los edificios hoy sumergidos. La evidencia sitúa esta producción doméstica excedentaria dentro de una economía costera de sal, recursos marinos, cultivos arbóreos e intercambio con ciudades del interior.',
      fuentes: [
        { label: 'McKillop (2024) — Flooded mangrove landscapes hide ancient Maya coastal sites in Belize, The Journal of Island and Coastal Archaeology 19(3): 484-504 (acceso abierto)', url: 'https://www.tandfonline.com/doi/full/10.1080/15564894.2022.2163323' },
      ],
    },
    {
      practica: 'Recolección manual de piangua (Anadara tuberculosa) en el Golfo Dulce, Costa Rica',
      periodo: 'Práctica documentada en comunidades de Golfito y Puerto Jiménez; publicado en 2015',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'Silva-Benavides y Bonilla (2015) documentaron la recolección manual de piangua (Anadara tuberculosa) por mujeres y hombres de comunidades costeras de Golfito y Puerto Jiménez en el Golfo Dulce (Costa Rica). La actividad se realiza manualmente durante la marea baja entre las raíces del mangle rojo, con conocimiento local sobre los bancos productivos y las épocas de veda reproductiva. El estudio analiza densidades poblacionales de la piangua y señala que la cosecha no regulada puede reducir el tamaño promedio de los organismos; la fuente orienta a articular los sistemas comunitarios de manejo con la biología del bivalvo.',
      fuentes: [
        { label: 'Silva-Benavides y Bonilla (2015) — Recolección de piangua en el Golfo Dulce, Rev. Biología Tropical 63 Suppl. 1', url: 'https://www.scielo.sa.cr/scielo.php?script=sci_arttext&pid=S0034-77442015000500287' },
      ],
    },
    {
      practica: 'Pesca artesanal tradicional de tortuga verde (Chelonia mydas) por los indígenas Miskitu de Nicaragua',
      periodo: 'Práctica sostenida por siglos; documentada entre 1991 y 2011 en la costa caribeña de Nicaragua',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'Lagueux y colaboradores (2014) documentaron la pesquería artesanal miskitu de tortuga verde en las costas del Caribe nicaragüense con datos de captura de 1991 a 2011. Los indígenas Miskitu practican esta pesquería desde hace siglos: las tortugas se capturan con redes de nylon en zonas de pastizal marino y la carne se distribuye entre familias según redes de parentesco, cubriendo necesidades proteicas comunitarias. El estudio analiza tendencias en tasas de captura y tamaño de los individuos, e identifica que la continuidad de la práctica está condicionada por la sostenibilidad de las poblaciones de tortuga en el contexto de la pesca artesanal.',
      fuentes: [
        { label: 'Lagueux et al. (2014) — Artisanal Green Turtle Fishery of Caribbean Nicaragua: Catch Rates and Trends, 1991-2011, PLOS ONE 9(4): e94580', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3989241/' },
      ],
    },
  ],

  // ── Caribe insular ────────────────────────────────────────────────────────────
  cuba_bosques_karst_y_pinares: [
    {
      practica: 'Cultivo tradicional de tabaco en el valle de Viñales',
      periodo: 'Desde comienzos del siglo XIX; técnicas tradicionales todavía en uso al momento de la inscripción',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'Pequeños productores del valle de Viñales mantienen métodos tradicionales para el tabaco y emplean tracción animal porque la mecanización puede reducir su calidad. En un paisaje kárstico de suelos cultivables discontinuos, la lección de diseño es ajustar escala, acceso y labores a los fondos de valle sin presentar una economía colonial del tabaco como saber indígena.',
      fuentes: [
        { label: 'UNESCO World Heritage Centre — Viñales Valley', url: 'https://whc.unesco.org/en/list/840/' },
      ],
    },
    {
      practica: 'Meliponicultura cubana con Melipona beecheii (abeja nativa sin aguijón)',
      periodo: 'Práctica precolombina documentada en Cuba; vigente en retroceso al momento del estudio en 2018',
      tipo: 'recoleccion',
      vigencia: 'en_retroceso',
      detalle:
        'Genaro y Lóriga (2018) documentaron la cría de Melipona beecheii por campesinos cubanos en las provincias de Pinar del Río, Matanzas y Mayabeque: colmenas en troncos ahuecados dentro del solar familiar, manejo de enjambres, cosecha de miel con propiedades medicinales distintas a las de la abeja africanizada y transmisión del conocimiento por vía familiar. La práctica es de origen precolombino y fue documentada desde el período indígena; la introducción de Apis mellifera y la pérdida de floración nativa explican su retroceso en las últimas décadas. Para el diseño predial, la fuente orienta a conservar la flora melífera nativa que sostiene a Melipona en solares y agroecosistemas de baja escala.',
      fuentes: [
        { label: 'Genaro y Lóriga (2018) — Meliponicultura con Melipona beecheii en Cuba, Insecta Mundi 643: 1-18', url: 'https://zenodo.org/records/3708208' },
      ],
    },
    {
      practica: 'Conucos Taínos: montículos de policultivo intercalado en las Antillas',
      periodo: 'Siglos XIV-XVI d. C. (pre-contacto); sistema revisado en perspectiva agronómica en 2017',
      tipo: 'cultivo',
      vigencia: 'historica',
      detalle:
        'Flores-Gutiérrez y Oleksiak (2017) incluyeron los conucos Taínos del Caribe occidental como ejemplo histórico de terrazas y montículos de cultivo en pequeña escala: montículos elevados en laderas donde se intersiembra yuca/mandioca, batata, zapallo y leguminosas fijadoras de nitrógeno. La combinación mantuvo la productividad del suelo hasta dos décadas sin laboreo, usando mulch de ramas para interceptar lluvia y reducir la erosión. El artículo sitúa el conuco como sistema agronómicamente sofisticado de la cuenca caribeña, anterior en siglos a los debates modernos sobre agricultura de conservación en pendiente.',
      fuentes: [
        { label: 'Flores-Gutiérrez y Oleksiak (2017) — Agronomic Challenges and Opportunities for Smallholder Terrace Agriculture (incluye conucos Taínos), Frontiers in Plant Science 8:331', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5355443/' },
      ],
    },
  ],
  antillas_menores_bosques_humedos_secos: [
    {
      practica: 'Agroforestería multiestrato tradicional de Dominica',
      periodo: 'Durante siglos; todavía en uso cuando fue documentada en 1991',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'Pequeños agricultores y fincas de Dominica combinaron cocoteros o cítricos en el estrato alto, banano, café o cacao en niveles intermedios y raíces cerca del suelo. La disposición aprovecha verticalmente parcelas húmedas y escarpadas y mantiene cobertura permanente; la fuente de 1991 registra continuidad en el territorio entonces denominado Carib Territory y en otros sitios, pero no demuestra por sí sola su extensión actual.',
      fuentes: [
        { label: 'FAO — Agroforestry systems in Dominica', url: 'https://www.fao.org/4/x5656e/x5656e05.htm' },
      ],
    },
    {
      practica: 'Sistema botánico de Bwa Mawego (Dominica): tubérculos, medicinales y frutales en herencia Kalinago',
      periodo: 'Sistema documentado en Bwa Mawego, comunidad de herencia Kalinago, Dominica; publicado en 2016',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'Quinlan y colaboradores (2016) documentaron el sistema de conocimiento botánico de Bwa Mawego, una comunidad rural de Dominica con herencia Kalinago: 50 especies de uso cotidiano entre tubérculos (taro/dasheen, ñame), vegetales, hierbas aromáticas, árboles frutales y plantas medicinales. El estudio analizó la transmisión del conocimiento en niños de 7 a 14 años dentro de familias extendidas y encontró que la exposición diaria en el hogar, no la educación formal, determina el conocimiento botánico. La práctica articula huerto peridoméstico, conuco y bosque de galería como unidades de aprendizaje y producción.',
      fuentes: [
        { label: 'Quinlan et al. (2016) — Children\'s acquisition of ethnobotanical knowledge in a Caribbean horticultural village, Journal of Ethnobiology 36(2): 433-456', url: 'https://bioone.org/journals/journal-of-ethnobiology/volume-36/issue-2/0278-0771-36.2.433/Childrens-Acquisition-of-Ethnobotanical-Knowledge-in-a-Caribbean-Horticultural-Village/10.2993/0278-0771-36.2.433.full' },
      ],
    },
    {
      practica: 'Sistemas alimentarios tradicionales con "ground provisions" en islas pequeñas del Caribe: terrazas e irrigación para tubérculos y raíces',
      periodo: 'Sistema pre-colonial con continuidad hasta el presente; revisado en perspectiva climática en 2022',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'Marrero y Mattei (2022) documentaron cómo las comunidades indígenas y tradicionales del Caribe isleño preservaron la calidad de suelos escasos mediante terrazas, zanjas de irrigación y conucos fertilizados para producir "ground provisions" (tubérculos como ñame, yautía, malanga y raíces como yuca), sistemas diseñados para resistir variabilidad climática extrema y mantener seguridad alimentaria en tierras volcánicas topográficamente complejas. El artículo argumenta que recuperar estos sistemas vegetales y tradicionales es una alternativa climáticamente resiliente frente a la dependencia de alimentos procesados importados que caracteriza la inseguridad alimentaria contemporánea de las islas pequeñas del Caribe.',
      fuentes: [
        { label: 'Marrero y Mattei (2022) — Reclaiming traditional, plant-based, climate-resilient food systems in small islands, Lancet Planetary Health 6(4): e291-e292', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9031398/' },
      ],
    },
  ],
  bahamas_pinares_manglares: [
    {
      practica: 'Quema del paisaje para agricultura y aprovechamiento de madera',
      periodo: 'Desde aproximadamente 830 d. C.; transformación forestal marcada hacia 970–1200 d. C.',
      tipo: 'fuego',
      vigencia: 'historica',
      detalle:
        'Los lucayos aumentaron las quemas en Gran Ábaco para abrir espacios agrícolas y obtener madera, con yuca como cultivo principal documentado. La perturbación redujo palmas y latifoliadas y favoreció la expansión de pinares pirógenos, mostrando cómo el manejo del fuego resolvía el desmonte pero alteraba la resiliencia del bosque insular.',
      fuentes: [
        { label: 'Fall, van Hengstum, Lavold-Foote, Donnelly y otros (2021) — Human arrival and landscape dynamics in the northern Bahamas, PNAS 118(10) (copia abierta en PubMed Central)', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7958357/' },
      ],
    },
    {
      practica: 'Manejo antrópico de la hutia bahamense (Geocapromys ingrahami): traslado y alimentación deliberada',
      periodo: 'Período Cerámico Tardío, aproximadamente 950-1500 d.C.',
      tipo: 'ganaderia',
      vigencia: 'historica',
      detalle:
        'LeFebvre y colaboradores (2019) documentaron evidencia zooarqueológica de que los Lucayo trasladaron hutias bahamenses (Geocapromys ingrahami) entre islas y les proporcionaron alimento deliberadamente durante el período Cerámico Tardío. La combinación de translocación entre islas, alimentación y protección indica una forma de gestión de fauna silvestre para asegurar disponibilidad proteica en un archipiélago con recursos terrestres limitados. Los autores interpretan esta práctica como manejo proto-domesticatorio de un mamífero insular, no como domesticación completa.',
      fuentes: [
        { label: 'LeFebvre et al. (2019) — Lucayan management of hutias in the Bahamas, PLoS ONE 14(9): e0220284', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6759148/' },
      ],
    },
    {
      practica: 'Cosecha del caracol reina (Lobatus gigas) por los Lucayo en San Salvador, Bahamas',
      periodo: 'Ca. 600-1500 d.C. (periodo precontacto Lucayo)',
      tipo: 'recoleccion',
      vigencia: 'historica',
      detalle:
        'Ruga, Meyer y Huntley (2019) analizaron 284 ejemplares de Lobatus gigas (caracol reina) con datacion por radiocarbono de conchales en 7 sitios de la isla de San Salvador, Bahamas. En el periodo Lucayo (anterior a 1492 CE), el 47% de la cosecha correspondia a ejemplares juveniles, indice menor que en periodos historicos posteriores, lo que sugiere un aprovechamiento comparativamente mas sostenible del recurso marino. La acumulacion sistematica de conchales evidencia que la cosecha del caracol era una practica alimentaria central en la dieta del pueblo Lucayo, con un patron de explotacion que preservo la estructura demografica de la poblacion.',
      fuentes: [
        { label: 'Ruga, Meyer y Huntley (2019) — Conch Fritters Through Time: Human Predation on Lobatus gigas, PALAIOS 34(8) / NSF PAR', url: 'https://par.nsf.gov/biblio/10155301-conch-fritters-through-time-human-predation-population-demographics-lobatus-gigas-san-salvador-island-bahamas' },
      ],
    },
  ],
  hispaniola_bosque_humedo: [
    {
      practica: 'Conucos elevados para raíces y policultivos taínos',
      periodo: 'Tradición ostionoide desde aproximadamente 600 d. C.; intensificación taína después de 1100 d. C.',
      tipo: 'suelo',
      vigencia: 'historica',
      detalle:
        'Poblaciones ostionoides y luego taínas de La Española practicaban cultivo intensivo de raíces en conucos, montículos o parcelas elevadas pequeñas. La yuca era el cultivo principal, y también se sembraban papas, porotos, maní y ajíes; la agricultura se complementaba con la pesca y los mariscos abundantes de la región.',
      fuentes: [
        { label: 'Florida Museum of Natural History — Taíno Culture History', url: 'https://www.floridamuseum.ufl.edu/histarch/research/haiti/en-bas-saline/taino-culture/' },
        { label: 'Florida Museum of Natural History — Taíno Society', url: 'https://www.floridamuseum.ufl.edu/histarch/research/haiti/en-bas-saline/taino-society/' },
      ],
    },
    {
      practica: 'Jardines criollos multiestratos con café en Haití',
      periodo: 'Sistema documentado en 28 fincas de los departamentos Nord y Grande-Anse de Haití; publicado en 2024',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'En los departamentos Nord y Grande-Anse de Haití, el sistema llamado Jardín Criollo combina café con árboles frutales, maderables y carboneros en el estrato alto, cacao, banana y plátano en niveles intermedios, y ñame y taro en el nivel inferior. El artículo documenta que este tipo de finca domina la producción cafetera haitiana con insumos mínimos y conserva mayor diversidad genética del café arábiga que muchas fincas tecnificadas, gracias a décadas de selección local no sistemática por los productores.',
      fuentes: [
        { label: 'Millet, Allinne, Vi, Marraccini et al. (2024) — Haitian coffee agroforestry systems harbor complex arabica variety mixtures and under-recognized genetic diversity, PLoS ONE 19(4): e0299493', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11020479/' },
      ],
    },
    {
      practica: 'Farmacopea de plantas medicinales en comunidades rurales de Haití',
      periodo: 'Encuesta en 120 hogares de ocho comunas del departamento occidental de Haití; publicado en 2024',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'Thesnor, Cheremond, Sylvestre y colaboradores (2024) realizaron una encuesta etnobotánica en 120 hogares de ocho comunas del departamento occidental de Haití y documentaron 75 especies vegetales de 43 familias usadas en preparados medicinales: infusiones, macerados, baños y cataplasmas principalmente para afecciones gastrointestinales, febriles y respiratorias. El estudio señala que la mayoría de las plantas se obtiene de huertos peridomésticos y de remanentes de bosque cercanos, y que el conocimiento persiste en poblaciones rurales pese a la alta tasa de deforestación en el país. Para el diseño predial, la fuente orienta a integrar en el estrato de huerta o en los bordes del terreno las especies de mayor relevancia medicinal local, incluso en contextos donde el bosque nativo esté muy degradado.',
      fuentes: [
        { label: 'Thesnor, Cheremond, Sylvestre et al. (2024) — Survey on the Traditional Use of Medicinal Herbs in Haiti: Knowledge, Practices and Efficacy, Plants 13(17): 2383', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11396795/' },
      ],
    },
  ],
  jamaica_bosque_humedo_karstico: [
    {
      practica: 'Uso multifuncional del bosque kárstico por comunidades cimarronas',
      periodo: 'Desde el período cimarrón anterior al tratado de 1739, con continuidad actual',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'Los cimarrones de Sotavento utilizaron el Cockpit Country como fuente de alimentos, refugio, agua y medicina, además de aprovechar cuevas, sumideros y senderos para sostener comunidades autónomas. La lectura fina del karst permitió localizar recursos y desplazarse por un relieve difícil, y la relación medicinal, espiritual y de subsistencia con el bosque continúa en su cultura.',
      fuentes: [
        { label: 'UNESCO World Heritage Centre — Cockpit Country Protected Area', url: 'https://whc.unesco.org/en/tentativelists/6822' },
      ],
    },
    {
      practica: 'Cosecha silvestre cimarrona: ñame, banana y caza en las Blue Mountains (Millbank)',
      periodo: 'Práctica documentada en la comunidad de Millbank, Blue Mountains; publicado en 2021',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'Campbell y colaboradores (2021) documentaron en Millbank, Blue Mountains, que el 77% de los hogares cosecha directamente del bosque: ñame como cultivo principal bajo dosel, complementado por banana, plátano, plantas medicinales y caza de cerdo silvestre. La comunidad mantiene herencia Maroon y organiza la relación con el bosque según conocimiento intergeneracional sobre qué cosechar, cuándo y en qué parte del territorio. El estudio identifica la cosecha silvestre como práctica de soberanía alimentaria y no solo como subsistencia de emergencia.',
      fuentes: [
        { label: 'Campbell et al. (2021) — Wild food harvesting and Maroon heritage in the Blue Mountains, Jamaica, Frontiers in Sustainable Food Systems', url: 'https://www.frontiersin.org/journals/sustainable-food-systems/articles/10.3389/fsufs.2021.663863/full' },
      ],
    },
    {
      practica: 'Recoleccion de raices forestales para tonicos por comunidades cimarronas de Jamaica',
      periodo: 'Desde el periodo cimarron (siglo XVII); practica activa documentada en 2021',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'Vandebroek et al. (2021) documentaron en comunidades cimarronas (Maroon) del noreste de Jamaica la recoleccion silvestre de raices de Smilax spp. (chainey root y sarsaparilla) en bosques de las Blue Mountains y John Crow Mountains. El proceso incluye recoleccion en fases lunares especificas, secado al sol o a la sombra, coccion en decoccion y fermentacion larga ("curado"). Los participantes atribuyen el origen de esta tradicion a los cimarrones que huyeron y sobrevivieron en los bosques, conectando la practica con la historia de resistencia y autonomia de sus comunidades en el bosque humedo montano.',
      fuentes: [
        { label: 'Vandebroek et al. (2021) — Root Tonics and Resilience: Building Strength, Health, and Heritage in Jamaica, Frontiers in Sustainable Food Systems 5', url: 'https://www.frontiersin.org/journals/sustainable-food-systems/articles/10.3389/fsufs.2021.640171/full' },
      ],
    },
  ],
  jamaica_bosque_seco: [
    {
      practica: 'Agroforestería y quema para cultivar yuca en White Marl',
      periodo: 'Aproximadamente 1050–450 años calibrados antes del presente',
      tipo: 'fuego',
      vigencia: 'historica',
      detalle:
        'La comunidad precolonial de White Marl manejó la vegetación mediante agroforestería y fuego, con fitolitos de yuca presentes durante toda la ocupación. Las quemas abrieron áreas de cultivo y condujeron una transición desde vegetación arbórea hacia palmares y, más tarde, un paisaje más abierto, sin que el cambio se explique por el paleoclima.',
      fuentes: [
        { label: 'Elliott, Maezumi, Robinson, Burn, Gosling, Mickleburgh, Walters y Beier (2022) — The legacy of 1300 years of land use in Jamaica, Journal of Island and Coastal Archaeology (copia abierta en el repositorio de Liverpool John Moores University)', url: 'https://researchonline.ljmu.ac.uk/id/eprint/18124/' },
      ],
    },
    {
      practica: 'Elaboración de root tonics: bebidas fermentadas con raíces y cortezas del bosque jamaicano',
      periodo: 'Práctica documentada en Jamaica como herencia afrojamaicana e indígena; publicado en 2021',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'Vandebroek y colaboradores (2021) documentaron la elaboración de root tonics en Jamaica: bebidas fermentadas preparadas a partir de raíces, cortezas, lianas y hojas secas cosechadas en el bosque seco y en el bosque húmedo de galería. El sistema involucra conocimiento de qué especies combinar, cuánto tiempo fermentar y para qué dolencias usar cada preparado, con raíces culturales afrojamaicanas e indígenas. La práctica articula el bosque secundario y los márgenes de camino como fuente de materia prima medicinal y de identidad cultural, lo que la convierte en argumento para conservar parches de vegetación leñosa en predios de producción.',
      fuentes: [
        { label: 'Vandebroek et al. (2021) — Root tonics and Jamaican forest ethnobotany, Frontiers in Sustainable Food Systems', url: 'https://www.frontiersin.org/journals/sustainable-food-systems/articles/10.3389/fsufs.2021.640171/full' },
      ],
    },
    {
      practica: 'Cosecha tradicional de pimenta gorda / allspice (Pimenta dioica) en el bosque seco jamaicano: recoleccion de bayas verdes y secado al sol',
      periodo: 'Practica tradicional en bosques secos jamaicanos; documentada en contexto de propiedades medicinales en 2012',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'Zhang y Lokeshwar (2012) documentaron la practica tradicional de cosecha de allspice / pimenta gorda (Pimenta dioica), especia nativa mas importante de Jamaica: las bayas verdes se cosechan antes de la madurez completa y se secan al sol, tecnica que preserva los aceites esenciales responsables de la calidad superior del allspice jamaicano reconocida mundialmente. El articulo documenta esta practica de cosecha como contexto para el analisis de las propiedades medicinales y bioactivas de la planta, identificando que el conocimiento de cuando cosechar y como secar es parte del patrimonio productivo de las comunidades rurales del bosque seco de Jamaica.',
      fuentes: [
        { label: 'Zhang y Lokeshwar (2012) — Medicinal Properties of the Jamaican Pepper Plant Pimenta dioica and Allspice, Evidence-Based Complementary and Alternative Medicine', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3891794/' },
      ],
    },
  ],
  manglares_antillanos: [
    {
      practica: 'Cultivo, cosecha y procesamiento de plantas alimentarias junto al manglar',
      periodo: 'Edad Cerámica tardía, entre 1290 y 780 años calibrados antes del presente',
      tipo: 'cultivo',
      vigencia: 'historica',
      detalle:
        'En Anse Trabaud, Martinica, los depósitos enterrados bajo sedimentos de manglar conservaron plantas alimentarias cultivadas y cosechadas en el sitio, luego procesadas y consumidas por una comunidad indígena. La secuencia también muestra que el asentamiento se desplazó tierra adentro frente a la erosión costera y los cambios de la barrera litoral. Es un caso localizado de producción alimentaria y reorganización del asentamiento en un borde lagunar vulnerable, no una práctica demostrada para todas las Antillas.',
      fuentes: [
        { label: 'Hofman y otros (2023) — Mangrove Archives: Unravelling Human-environment Interactions from Deeply Buried Deposits at the Site Anse Trabaud, Martinique, Lesser Antilles (1290-780 cal BP), Environmental Archaeology 28(3) (acceso abierto)', url: 'https://www.tandfonline.com/doi/full/10.1080/14614103.2021.1921676' },
      ],
    },
    {
      practica: 'Cosecha artesanal de ostras de mangle (Crassostrea rhizophorae) en Puerto Rico',
      periodo: 'Práctica de origen precolombino; documentada en Puerto Rico como vigente en 2026',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'Gómez-Andújar y colaboradores (2026) documentaron la cosecha artesanal de ostras de mangle (Crassostrea rhizophorae) en Puerto Rico: extracción manual con machete de las ostras adheridas a las raíces aéreas del mangle rojo, práctica de origen indígena precolombino que continúa en comunidades costeras. El estudio analiza la viabilidad de la cosecha sostenible y documenta el conocimiento local sobre temporadas, densidades y técnicas para evitar dañar el árbol hospedador. La fuente identifica la práctica como parte de la identidad costera puertorriqueña y como alternativa económica de bajo impacto en humedales de manglar.',
      fuentes: [
        { label: 'Gómez-Andújar et al. (2026) — Artisanal harvest of mangrove oysters in Puerto Rico, Frontiers in Marine Science', url: 'https://www.frontiersin.org/journals/marine-science/articles/10.3389/fmars.2026.1882443/full' },
      ],
    },
    {
      practica: 'Cria artesanal del cangrejo terrestre negro (Gecarcinus ruricola) en las Bahamas: engorde en corrales de piedra y cosecha estacional',
      periodo: 'Practica documentada en la isla de Andros, Bahamas, en 2025',
      tipo: 'ganaderia',
      vigencia: 'en_uso',
      detalle:
        'McGaw y colaboradores (2025) documentaron la cria artesanal del cangrejo terrestre negro (Gecarcinus ruricola) en Andros, Bahamas: durante la migracion reproductiva estacional los pobladores locales capturan hembras ovigeras, las mantienen en corrales de piedra construidos en la vegetacion costanera donde se alimentan de hojas y frutos, y las cosechan para consumo y venta durante semanas o meses. El estudio analiza la fisiologia de los animales en confinamiento pero documenta extensamente la practica tradicional bahamena como contexto etnobiologico: los corrales son infraestructura heredada, el conocimiento de cuando y donde capturar es transmitido intrageneracionalmente, y la especie es un alimento festivo de alta demanda local.',
      fuentes: [
        { label: 'McGaw et al. (2025) — Husbandry of the black land crab Gecarcinus ruricola from the Bahamas, PLOS ONE (PubMed Central)', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12560874/' },
      ],
    },
  ],
  trinidad_tobago_bosques: [
    {
      practica: 'Cultivo de cacao criollo y trinitario en fincas y plantaciones',
      periodo: 'Desde 1525; comercio desde comienzos del siglo XVIII; transición hacia pequeños productores después de 1807',
      tipo: 'cultivo',
      vigencia: 'en_retroceso',
      detalle:
        'La historia sectorial de Trinidad registra la primera plantación española de cacao criollo en 1525, introducciones comerciales desde Venezuela alrededor de 1678 y la posterior formación del híbrido trinitario con forastero. También documenta el origen colonial y esclavista de la expansión, seguido por una clase de pequeños productores tras la abolición del tráfico esclavista. Es una práctica histórica insular todavía presente pero en retroceso; la fuente no autoriza a presentarla como saber indígena ni a omitir su régimen laboral.',
      fuentes: [
        { label: 'Bekele (2004) — The History of Cocoa Production in Trinidad and Tobago, Cocoa Research Unit, University of the West Indies', url: 'https://sta.uwi.edu/cru/sites/default/files/cru/HistoryCocoaProductionTT.pdf' },
      ],
    },
    {
      practica: 'Uso medicinal de plantas por comunidades rurales de Trinidad: 917 remedios únicos',
      periodo: '450 hogares en 50 comunidades rurales de Trinidad; publicado en 2015',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'Clement y colaboradores (2015) documentaron el uso medicinal de plantas en 50 comunidades rurales de Trinidad a través de encuestas a 450 hogares: 917 remedios únicos para afecciones respiratorias, genitourinarias y posnatales, principalmente en forma de infusiones y baños preparados con plantas del huerto doméstico, del bosque secundario y de los bordes de camino. El estudio identifica herencia cultural Arawak y Carib en los usos de plantas del bosque nativo, junto con influencias africanas e indo-caribeñas en el sistema medicinal doméstico. La práctica depende de mantener huertos peridomésticos con diversidad de especies y acceso a parches de vegetación nativa.',
      fuentes: [
        { label: 'Clement et al. (2015) — Medicinal plant use in rural Trinidad: 917 remedies, 450 households, J. Ethnobiology and Ethnomedicine 11(67)', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4570261/' },
      ],
    },
    {
      practica: 'Uso ritual de plantas por cazadores de Trinidad: preparados para atraer presa y para proteccion personal en el monte',
      periodo: 'Practica documentada en comunidades rurales de Trinidad; publicado en 2001',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'Lans y colaboradores (2001) documentaron 31 especies vegetales y animales usadas por cazadores rurales de Trinidad en dos sistemas paralelos: preparados para atraer o facilitar la caza de paca, aguti, laure y otras especies del bosque, y preparados para proteccion personal del cazador durante las jornadas nocturnas. Las plantas se recolectan en el bosque secundario y en el sotobosque de las fincas; el conocimiento de que combinar, como preparar y cuando aplicar cada mezcla es transmitido intrageneracionalmente. El estudio registra el vinculo entre la practica de caza y la conservacion del bosque denso como habitat funcional de las especies objetivo.',
      fuentes: [
        { label: 'Lans et al. (2001) — Ethnoveterinary medicines used by hunters in Trinidad, Journal of Ethnobiology and Ethnomedicine (PMC)', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC60997/' },
      ],
    },
  ],

  // ── Mesopotamia y desierto sirio-arabigo ──────────────────────────────────────
  mesopotamia_marismas: [
    {
      practica: 'Cría de búfalos y aprovechamiento de juncos en humedal',
      periodo: 'Durante miles de años; interrumpida por el drenaje de fines del siglo XX y retomada parcialmente desde 2003',
      tipo: 'ganaderia',
      vigencia: 'en_retroceso',
      detalle:
        'La misión de UNESCO documenta que las comunidades árabes de las marismas sostuvieron durante milenios la cría de búfalos, la pesca y la construcción con juncos, antes del drenaje forzado. El sistema depende de conservar agua somera y vegetación palustre: los juncos aportan forraje y material constructivo, mientras los búfalos aprovechan un ambiente que no admite agricultura convencional. La fuente señala que la cría de búfalos y las casas de juncos continúan, aunque con menor población y materiales nuevos.',
      fuentes: [
        { label: 'UNESCO World Heritage Centre (2025) — Reactive Monitoring Mission to the Ahwar of Southern Iraq', url: 'https://whc.unesco.org/document/223567' },
      ],
    },
    {
      practica: 'Pesca tradicional con arpón y redes por los Ma\'dān de las marismas del sur de Iraq',
      periodo: 'Práctica milenaria documentada en estudio de caso IPSI de 2012; en retroceso desde el drenaje de los años 1990',
      tipo: 'recoleccion',
      vigencia: 'en_retroceso',
      detalle:
        'El estudio de caso de IPSI documenta la pesca tradicional de los Ma\'dān en las marismas del sur de Iraq: el arpón es el método principal para especies grandes, complementado por redes de tiro para peces más pequeños y redes fijas en la orilla. Los pescadores respetan periodos de restricción estacional durante el desove y transmiten el conocimiento de hábitats, épocas y técnicas de generación en generación. El drenaje forzado de los años noventa destruyó las marismas y desplazó a las comunidades; la restauración parcial desde 2003 no recuperó la densidad de peces ni los patrones culturales de pesca previos.',
      fuentes: [
        { label: 'IPSI/UNU-IAS (2012) — Traditional fishing by Marsh Arabs in the Southern Marshes of Iraq, Satoyama Initiative Case Study', url: 'https://satoyamainitiative.org/case_studies/iraq-traditional-agriculture-by-marsh-arabs-in-the-southern-marshes/' },
      ],
    },
    {
      practica: 'Cosecha de Phragmites australis para construccion del mudhif y techos de barro en las marismas de Mesopotamia',
      periodo: 'Practica milenaria documentada entre los Arabes de las Marismas (Marsh Arabs / Madan); publicado en 2013',
      tipo: 'recoleccion',
      vigencia: 'en_retroceso',
      detalle:
        'Kobbing y colaboradores (2013) documentaron la cosecha y el uso de Phragmites australis (junco comun) por los Arabes de las Marismas de Iraq: los tallos se cosechan en temporada seca para construir los mudhif, grandes salas comunales con arcos de juncos entrelazados de hasta diez metros de alto, y para cubrir las paredes de barro de las casas flotantes. El sistema requiere conocimiento del ciclo fenologico del junco —cuando esta maduro y seco para cortar, que altura seleccionar, como almacenar para que no se pudra— y se transmite entre generaciones dentro de las comunidades Madan. La fuente documenta la coexistencia del junco con los bufalo en el ecosistema de marisma y analiza la viabilidad de las poblaciones de Phragmites en relacion con la restauracion del humedal post-drenaje.',
      fuentes: [
        { label: 'Kobbing et al. (2013) — Phragmites australis as a resource in the southern Iraqi marshes, Mires and Peat 13(5)', url: 'https://www.mires-and-peat.net/article/129325' },
      ],
    },
  ],
  desierto_norarabigo: [
    {
      practica: 'Comederos de caza colectiva mediante cometas del desierto',
      periodo: 'Desde hace al menos 9.000 años en Jordania y el norte de Arabia',
      tipo: 'recoleccion',
      vigencia: 'historica',
      detalle:
        'El registro arqueológico documenta largas alineaciones de piedra que conducían animales silvestres hacia recintos rodeados de fosas. La disposición usa la topografía y el movimiento del rebaño para concentrar un recurso disperso en el desierto; muestra que la ubicación de cercos, embudos y puntos de captura se diseñaba a escala de paisaje. Es evidencia histórica de caza colectiva, no una práctica aplicable hoy sobre fauna silvestre.',
      fuentes: [
        { label: 'Crassard et al. (2023) — The oldest plans to scale of humanmade mega-structures, PLOS ONE', url: 'https://journals.plos.org/plosone/doi?id=10.1371/journal.pone.0277927' },
      ],
    },
  ],
  harrat_basalto: [
    {
      practica: 'Diques de gravedad para captar crecidas de uadi',
      periodo: 'Desde los primeros siglos de nuestra era; algunos diques de Khaybar podrían ser preislámicos',
      tipo: 'agua',
      vigencia: 'historica',
      detalle:
        'Los diques históricos de Khaybar y Medina cerraban pasos estrechos de los uadis para retener lluvias torrenciales y alimentar canales hacia campos próximos. La obra combina captación, laminación de la crecida y distribución posterior: reduce daño aguas abajo y convierte pulsos breves en una reserva agrícola. UNESCO advierte que varias cronologías siguen en debate, por eso el período conserva esa incertidumbre.',
      fuentes: [
        { label: 'UNESCO World Heritage Centre — Water Management in Saudi Arabia: The Ancient Dams', url: 'https://whc.unesco.org/en/tentativelists/6637' },
      ],
    },
  ],
  estepa_siria_badia: [
    {
      practica: 'Trashumancia estacional con reserva de pastura hema',
      periodo: 'Desde tiempos antiguos hasta la Segunda Guerra Mundial; en retroceso acelerado desde 1958',
      tipo: 'ganaderia',
      vigencia: 'en_retroceso',
      detalle:
        'La FAO describe a las comunidades pastoriles beduinas de la Badia siria moviendo los rebaños con las lluvias y manteniendo derechos de pastoreo sobre ciertos recursos como hema, pastura reservada para la sequía o la emergencia. Entraban a la estepa con las lluvias de otoño y salían al agotarse el agua superficial a fines de primavera, de modo que la pastura descansaba buena parte del año y el número de animales quedaba limitado a lo que el período de escasez podía sostener; en verano pastaban los rastrojos y las pajas de los campos agrícolas. Después de la Segunda Guerra Mundial el transporte motorizado, la nacionalización de la tierra de pastoreo —que quedó de acceso abierto y sin supervisión— y la introducción del alimento concentrado en 1958 rompieron esos límites.',
      fuentes: [
        { label: 'FAO (2005) — Grasslands of the World, The Near East: Syrian Arab Republic', url: 'https://www.fao.org/4/y8344e/y8344e0i.htm' },
      ],
    },
  ],
  mesopotamia_jazira: [
    {
      practica: 'Cereal de secano fertilizado por pastoreo y residuos domésticos',
      periodo: 'Más de 8.000 años; intensificación documentada en la Edad del Bronce temprana',
      tipo: 'suelo',
      vigencia: 'historica',
      detalle:
        'El estudio geoarqueológico de la Jazira —la franja semiárida del creciente fértil entre el Tigris y el Éufrates— registra más de ocho milenios de asentamiento y cultivo sobre el suelo típico, el Xerosol cálcico, que produce cereal en la mayoría de los años regado sólo por la lluvia. El análisis de fosfatos del suelo y el muestreo extensivo de tiestos mostraron que el suelo de arada se enriqueció con desechos animales y de los asentamientos, posiblemente por el pastoreo y el abonado en la antigüedad. En la Edad del Bronce temprana el uso del suelo se intensificó y cada asentamiento aparece rodeado de un halo de dispersión cerámica, que corresponde a los momentos de máxima población. El artículo es de acceso pago: esta entrada se apoya en su resumen público.',
      fuentes: [
        { label: 'Wilkinson, T. J. (1990) — Soil development and early land use in the Jazira region, Upper Mesopotamia, World Archaeology 22(1): 87-103 (resumen público; el texto completo es de pago)', url: 'https://www.tandfonline.com/doi/abs/10.1080/00438243.1990.9980131' },
      ],
    },
  ],

  // ── Peninsula arabiga ─────────────────────────────────────────────────────────
  nefud_rub_al_khali: [
    {
      practica: 'Oasis datilero en tres estratos con riego falaj',
      periodo: 'Desarrollado durante milenios; vigente con apoyo creciente de bombeo',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'La FAO documenta en Liwa un dosel de palmeras, frutales intermedios y cultivos anuales, abastecido por canales falaj que conducen agua por gravedad. Los tres estratos moderan viento, temperatura y humedad relativa, permitiendo producción en el borde del Rub al-Jali. La fuente aclara que el flujo natural ya no alcanza y hoy se complementa con agua bombeada.',
      fuentes: [
        { label: 'FAO GIAHS — Al Ain and Liwa Historical Date Palm Oases, United Arab Emirates', url: 'https://www.fao.org/giahs/giahs-around-the-world/united-arab-emirates-al-ain-liwa-date-palm-oases/en' },
      ],
    },
  ],
  asir_altiplano_seco: [
    {
      practica: 'Hima: descanso rotativo de pasturas y montes',
      periodo: 'Durante más de 1.400 años; aún persiste en decenas de reservas',
      tipo: 'ganaderia',
      vigencia: 'en_uso',
      detalle:
        'El sistema hima separa cíclicamente áreas de pastoreo, bosque o floración para que la vegetación se regenere antes de volver a usarse. En Asir, cada aldea gobernaba una o más reservas mediante normas consuetudinarias, ajustando acceso, estación y tipo de aprovechamiento. Para el diseño predial, el principio transferible es dejar descansos espacialmente explícitos y ligados al ciclo de semillazón, no abrir toda la superficie a la vez.',
      fuentes: [
        { label: 'UNESCO World Heritage Centre — The Rural Cultural Landscapes of Sarawat Mountains', url: 'https://whc.unesco.org/en/tentativelists/6640/' },
      ],
    },
    {
      practica: 'Medicina tradicional con plantas del altiplano árido de Asir (Arabia Saudita)',
      periodo: 'Documentado en entrevistas de campo en la provincia de Asir; práctica con transmisión oral generacional',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'En la provincia de Asir (Arabia Saudita suroccidental), 150 informantes documentaron 80 especies de plantas medicinales de 38 familias angiospermas para tratar 9 categorías de afecciones. El estudio identificó 10 especies con usos medicinales no registrados previamente en la región. Syzygium aromaticum y Mentha spicata presentaron la mayor frecuencia relativa de cita. La transmisión del conocimiento es primariamente oral y generacional, y el estudio alerta sobre el riesgo de pérdida ante la urbanización acelerada de la provincia.',
      fuentes: [
        { label: 'Alshaqhaa et al. (2025) — Ethnobotanical study on medicinal plants used in the Aseer province, Southwestern Saudi Arabia, J Ethnobiol Ethnomed', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12125768/' },
      ],
    },
  ],
  arabia_sur_bosque_niebla: [
    {
      practica: 'Sangrado tradicional del árbol de incienso',
      periodo: 'Desde la Antigüedad; documentado en el comercio al menos desde fines del siglo I a.C. y vigente',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'En los uadis de Dofar se recolecta resina de Boswellia sacra mediante incisiones repetidas, conservando árboles vivos en un ambiente extremadamente seco. El puerto de Khor Rori fue establecido a fines del siglo I a.C. dentro del comercio regional del incienso, y Wadi Dawkah conserva la producción en su contexto natural. La ubicación del arbolado en uadis y el cuidado del individuo productor son más importantes que maximizar densidad o desmontar el sotobosque.',
      fuentes: [
        { label: 'UNESCO World Heritage Centre — Land of Frankincense', url: 'https://whc.unesco.org/en/list/1010' },
      ],
    },
  ],
  arabia_este_niebla: [
    {
      practica: 'Cosecha de resina de incienso en wadis de Dhofar',
      periodo: 'Producción y comercio desde la Antigüedad; cosecha vigente',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'En Wadi Dawkah, Omán, la resina de Boswellia sacra se produjo, recolectó y comerció dentro de una red que vinculaba los wadis del interior costero con oasis y puertos de Dhofar. Los árboles crecen en el lecho aluvial de un wadi que drena estacionalmente hacia Rub al-Jali bajo calor extremo, y la cosecha continúa. UNESCO documenta la continuidad territorial y comercial, pero no identifica por nombre a quienes realizan hoy la extracción ni describe el corte de sangrado.',
      fuentes: [
        { label: 'UNESCO World Heritage Centre — Land of Frankincense', url: 'https://whc.unesco.org/en/list/1010' },
      ],
    },
  ],
  desierto_arabigo: [
    {
      practica: 'Hema: reserva consuetudinaria de pastos y agua',
      periodo: 'Desde tiempos preislámicos; transformación profunda bajo sistemas estatales modernos',
      tipo: 'ganaderia',
      vigencia: 'en_retroceso',
      detalle:
        'El hema es un concepto de propiedad comunal conocido en la cultura árabe y legitimado por el conjunto del derecho islámico. Su origen histórico es desconocido, pero los pastores nómadas de la península Arábiga ya lo practicaban en tiempos preislámicos: la tierra reservada quedaba protegida por la ʻasabiyah —la solidaridad del grupo—, los pastores de otras tribus necesitaban permiso del majlis, el consejo tribal, y el ʻurf, el derecho consuetudinario, regulaba los derechos de usufructo y las sanciones. La fuente es un estudio de la FAO sobre los beduinos de la República Árabe Siria y su tesis central es una advertencia: los documentos de proyecto reinventaron el nombre hema para justificar instituciones nuevas, así que no debe suponerse continuidad automática entre la institución histórica y cualquier cooperativa moderna.',
      fuentes: [
        { label: 'Triulzi (2002) — Empty and populated landscapes: the Bedouin of the Syrian Arab Republic between development and State, FAO Land Reform 2002/2', url: 'https://www.fao.org/4/y2519t/y2519t04.htm' },
      ],
    },
  ],
  golfo_llanura_costera: [
    {
      practica: 'Oasis datilero irrigado con manantiales, pozos y canales abiertos',
      periodo: 'Del Neolítico al presente',
      tipo: 'agua',
      vigencia: 'en_uso',
      detalle:
        'Al-Ahsa organiza jardines y palmerales mediante manantiales, pozos, canales abiertos y un lago de drenaje sobre una capa freática somera. UNESCO describe una tradición agrícola continua cuya distribución de agua estructura el oasis y que aún mantiene cultivos junto a 2,5 millones de palmeras datileras. La continuidad no implica que todas las obras actuales sean neolíticas: el paisaje evolucionó y la distribución de agua cambió en las últimas décadas.',
      fuentes: [
        { label: 'UNESCO World Heritage Centre — Al-Ahsa Oasis, an Evolving Cultural Landscape', url: 'https://whc.unesco.org/en/list/1563' },
      ],
    },
  ],

  // ── Yemen ─────────────────────────────────────────────────────────────────────
  tihama_costa_arida: [
    {
      practica: 'Riego por avenida con diques y acequias masqua',
      periodo: 'Practicado durante miles de años; vigente',
      tipo: 'agua',
      vigencia: 'en_uso',
      detalle:
        'La documentación de FAO describe el desvío de avenidas estacionales desde los uadis mediante pequeños diques de tierra o piedra hacia acequias tradicionales llamadas masqua. En la Tihama, el sistema reparte sobre terrazas una crecida que de otro modo sería destructiva y permite sembrar sorgo, mijo y maíz sin depender de lluvia local regular. También recarga acuíferos someros y llena abrevaderos.',
      fuentes: [
        { label: 'FAO — Being the Change in Yemen: Improving Integrated Water Resources Management for Food Security', url: 'https://www.fao.org/countryprofiles/news-archive/detail-news/en/c/1634924/' },
      ],
    },
  ],
  yemen_montana_aterrazada: [
    {
      practica: 'Terrazas de piedra para cosechar lluvia en laderas',
      periodo: 'Desde al menos el tercer milenio a.C.; todavía en uso',
      tipo: 'suelo',
      vigencia: 'en_uso',
      detalle:
        'Las terrazas convierten pendientes abruptas en superficies cultivables y frenan la escorrentía para que el agua infiltre en el perfil. Los muros retienen suelo fértil, reducen erosión y distribuyen lluvias estacionales en una montaña semiárida con muy poca tierra llana. UNESCO documenta continuidad funcional y reparación comunitaria de muros después de crecidas.',
      fuentes: [
        { label: 'UNESCO World Heritage Centre — Agricultural Terraces in Yemen', url: 'https://whc.unesco.org/en/tentativelists/6875/' },
      ],
    },
    {
      practica: 'Apicultura tradicional yemení: colmenas de tronco, caña y arcilla; migración estacional',
      periodo: 'Práctica documentada en Yemen con tres etapas históricas de desarrollo; vigente en 2003',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'Khanbash (2003) describe las tres etapas de la apicultura tradicional yemení: colmenas primitivas en troncos huecos o cestas vegetales, colmenas tradicionales khayzarān de cañas o arcilla de 100-125 cm y migración estacional de colmenas hacia flores de matorral y cultivos de montaña para aprovechar distintas floraciones. El sistema integra conocimiento del calendario floral, del comportamiento de las abejas y de los territorios de migración; la miel yemení de montaña tiene alta reputación regional. La fuente describe la apicultura como práctica productiva central en la economía de la montaña aterrazada yemení.',
      fuentes: [
        { label: 'Khanbash (2003) — Traditional beekeeping in Yemen, OpenEdition Books / CEFAS', url: 'https://books.openedition.org/cefas/2884?lang=en' },
      ],
    },
    {
      practica: 'Conservacion de 75 variedades locales de sorgo en las terrazas de las tierras altas de Yemen',
      periodo: 'Practica documentada en comunidades agricultoras de las tierras altas de Yemen en el capitulo publicado en 2003',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'El capitulo publicado por CEFAS/OpenEdition documenta la conservacion in situ de 75 variedades locales de sorgo (Sorghum bicolor) en las terrazas de las tierras altas de Yemen: cada variedad es seleccionada y mantenida por agricultores que identifican criterios de adaptacion local como resistencia a la sequia, precocidad o tolerancia a los suelos poco profundos de las terrazas. El capitulo analiza el mercado local de semillas y el intercambio varietal entre familias como el mecanismo que sostiene esa diversidad fuera de un banco formal de germoplasma. La riqueza varietal del sorgo yemeni de montana es la respuesta productiva a un ambiente extremadamente heterogeneo donde ningun cultivar unico funciona en todas las exposiciones y altitudes de la misma terraza.',
      fuentes: [
        { label: 'CEFAS/OpenEdition — Sorghum diversity and seed markets in the highlands of Yemen (2003, capitulo de libro)', url: 'https://books.openedition.org/cefas/2852?lang=en' },
      ],
    },
  ],
  hadramaut_meseta: [
    {
      practica: 'Riego de campos con crecidas estacionales de uadi',
      periodo: 'Practicado durante miles de años en Yemen; aún vigente en Hadramaut, aunque en retroceso frente al bombeo',
      tipo: 'agua',
      vigencia: 'en_retroceso',
      detalle:
        'El riego por avenida desvía pulsos de crecida hacia parcelas escalonadas y deja que el sedimento y el agua se distribuyan antes de pasar al nivel siguiente. En Hadramaut, esta lógica permite una campaña después de lluvias lejanas aun donde no hay curso permanente; la expansión de pozos motorizados redujo su uso. Su diseño exige aliviaderos y rutas de excedente, porque la misma crecida que riega puede erosionar.',
      fuentes: [
        { label: 'FAO — Being the Change in Yemen: Improving Integrated Water Resources Management for Food Security', url: 'https://www.fao.org/countryprofiles/news-archive/detail-news/en/c/1634924/' },
      ],
    },
  ],
  socotra: [
    {
      practica: 'Yaharuf: traslado estacional a los huertos de dátiles',
      periodo: 'Práctica del período del Sultanato todavía vigente en 2014, aunque menos extendida',
      tipo: 'recoleccion',
      vigencia: 'en_retroceso',
      detalle:
        'En Socotra, pescadores de la costa y pastores del interior se trasladaban a los huertos de dátiles en junio y julio, antes del monzón del sudoeste, para convertirse temporalmente en cosechadores. Ese movimiento, llamado yaharuf, podía hacerse por relevos de pocos días o mantener a las familias en el huerto durante toda la cosecha; históricamente amortiguaba el hambre estacional. La práctica seguía viva durante el estudio, pero con menor alcance que durante el Sultanato, por lo que no se presenta como trashumancia ganadera ni como continuidad intacta.',
      fuentes: [
        { label: 'Elie (2014) — Pastoralism in Soqotra: external entanglements and communal mutations, Pastoralism 4', url: 'https://link.springer.com/article/10.1186/s13570-014-0016-3' },
      ],
    },
  ],

  // ── Iran y Sistan ─────────────────────────────────────────────────────────────
  kuh_rud_montano: [
    {
      practica: 'Qanat y azafrán de bajo consumo hídrico',
      periodo: 'Qanats con más de 2.500 años de suministro; sistema de azafrán vigente',
      tipo: 'agua',
      vigencia: 'en_uso',
      detalle:
        'En Gonabad, túneles subterráneos interceptan el acuífero y conducen agua por gravedad hasta parcelas de azafrán, un cultivo de alto valor y baja demanda hídrica. Llevar el agua bajo tierra reduce evaporación y evita extraer desde el fondo del acuífero; la distribución comunitaria organiza turnos y mantenimiento. La combinación responde a aridez extrema sin suponer que el acuífero es ilimitado.',
      fuentes: [
        { label: 'FAO GIAHS — Qanat-based Saffron Farming System in Gonabad, Iran', url: 'https://www.fao.org/giahs/giahs-around-the-world/iran-qanat-based-saffron-system/en' },
      ],
    },
  ],
  elburz_estepa_forestal: [
    {
      practica: 'Jardines de inundación del Bāghestān',
      periodo: 'Desde hace miles de años; vigente',
      tipo: 'agua',
      vigencia: 'en_uso',
      detalle:
        'Al pie del Elburz, el Bāghestān de Qazvin remodela la cuenca con diques y parcelas para extender crecidas estacionales sobre huertos de pistacho, almendro, vid y albaricoque. El agua queda retenida e infiltra lentamente; dos inundaciones anuales sostienen los árboles durante el verano y a la vez protegen la ciudad aguas abajo. El mantenimiento se concentra en diques, poda, injerto y limpieza, no en riego continuo.',
      fuentes: [
        { label: 'FAO GIAHS — Ancient Traditional Gardens of Qazvin Bāghestān, Iran', url: 'https://www.fao.org/giahs/giahs-around-the-world/iran-qazvin-ancient-gardens/en' },
      ],
    },
    {
      practica: 'Recolección de plantas silvestres comestibles en las montañas de Semnan (norte de Irán)',
      periodo: 'Documentado en entrevistas de campo de 2021–2022; práctica con raíces históricas',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'En la región de Shahrood, provincia de Semnan, se documentaron 67 taxones silvestres comestibles de 24 familias mediante 44 entrevistas en 12 aldeas. Las familias más representadas son Rosaceae (9), Apiaceae (8) y Lamiaceae (8), y el género Allium concentra la mayor diversidad específica. Las hojas jóvenes y las partes aéreas tiernas son los órganos más consumidos, recolectados principalmente en abril–mayo en áreas cercanas a las aldeas y en pastizales. Los indicadores de valor de uso revelan el estado frágil del conocimiento ante el cambio climático y la presión antrópica sobre los pastizales de montaña.',
      fuentes: [
        { label: 'Asadi et al. (2024) — Ethnobotanical study of wild edible plants in the mountainous regions of Semnan Province, Iran, J Ethnobiol Ethnomed', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11451187/' },
      ],
    },
  ],
  sistan_registan: [
    {
      practica: 'Molino vertical asbad movido por los vientos de 120 días',
      periodo: 'De origen medieval o anterior en Sistán; difundido fuera de Irán hacia el siglo XII',
      tipo: 'cultivo',
      vigencia: 'historica',
      detalle:
        'Los asbad orientan aberturas al viento estacional fuerte para mover un eje vertical y moler cereal sin agua ni combustible. En Sistán, la tecnología convierte una limitante —viento persistente y escasez hídrica— en energía de procesamiento próxima al cultivo. La ubicación y orientación del edificio forman parte del sistema tanto como la maquinaria.',
      fuentes: [
        { label: 'UNESCO World Heritage Centre — Asbads (windmill) of Iran', url: 'https://whc.unesco.org/en/tentativelists/6192' },
      ],
    },
  ],
  badghyz_pistacho: [
    {
      practica: 'Implantación rala de pistacho en hoyos para restaurar laderas áridas',
      periodo: 'Ensayos desde 1930; siembra corregida desde 1931 y continuidad posterior',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'El programa forestal de Badghyz ensayó pistachos en hoyos en 1930, corrigió la técnica al año siguiente y llegó a formar casi cinco mil hectáreas de arbolado implantado hacia 1985. La experiencia abandonó las densidades altas: con el espaciamiento semejante al natural los árboles fructificaban a los 15–16 años, frente a 25–30 años en plantaciones densas. Es una práctica técnica contemporánea de restauración y producción —no un saber ancestral atribuido a un pueblo— para una especie resistente a sequía, plagas y enfermedades en laderas áridas.',
      fuentes: [
        { label: 'State News Agency of Turkmenistan (2018) — Badkhyz hills is the area of distribution of natural pistachios', url: 'https://turkmenistan.gov.tm/index.php/en/post/10005/badkhyz-hills-is-the-area-of-distribution-of-natural-pistachios' },
      ],
    },
  ],
  hircania_caspio: [
    {
      practica: 'Pastoreo de altura en las montañas Talesh',
      periodo: 'Desde hace aproximadamente 6.500 años',
      tipo: 'ganaderia',
      vigencia: 'historica',
      detalle:
        'Un testigo de sedimento del lago Neor conservó una secuencia de 6.500 años rica en polen y en restos de escarabajos, con una proporción alta de especies coprófagas y coprófilas a lo largo de todo el testigo. El polen dibuja una estepa abierta típica de las tierras altas irano-turanias, con el bosque hircano templado y húmedo hacia el este: lo que la fuente documenta está al lado del bosque y no adentro. Insectos, polen y la evidencia arqueológica del noroeste iraní coinciden en que hubo pastoreo en las alturas de Talesh desde hace al menos 6.500 años. El título plantea la trashumancia como pregunta y no como hecho probado, y por eso la ficha conserva «pastoreo de altura» y no inventa una ruta estacional.',
      fuentes: [
        { label: 'Ponel y otros (2013) — Fossil beetles as possible evidence for transhumance during the middle and late Holocene in the high mountains of Talysch (Talesh) in NW Iran?, Environmental Archaeology 18(3): 201-210 (resumen público; el texto completo es de pago)', url: 'https://doi.org/10.1179/1749631413Y.0000000007' },
      ],
    },
  ],
  iran_sur_nubo_sindico: [
    {
      practica: 'Palmeras datileras en hoyos profundos para aprovechar lluvia invernal',
      periodo: 'Documentada en el siglo XII',
      tipo: 'agua',
      vigencia: 'historica',
      detalle:
        'Ebn al-Balji registró en los distritos costeros de Korān e Īrāhestān, Fars, palmeras datileras plantadas en hoyos tan profundos que sólo sobresalían las copas adultas. La fuente explica que el objetivo era aprovechar al máximo la lluvia invernal limitada. Es una solución histórica localizada del litoral sur iraní; no prueba que el sistema siga en uso ni que sea apropiado donde la salinidad o el nivel freático difieran.',
      fuentes: [
        { label: 'Alam (1994; actualización 2016) — DATE PALM, Encyclopaedia Iranica VII(2)', url: 'https://www.iranicaonline.org/articles/date-palm/' },
      ],
    },
  ],
  kopet_dag: [
    {
      practica: 'Riego por gravedad y cuencas combinado con cereal resistente y rebaños',
      periodo: 'Desde el V milenio a. C.',
      tipo: 'agua',
      vigencia: 'historica',
      detalle:
        'En el piedemonte del Kopet Dag, pequeños caudales montanos relativamente estables sostuvieron mijo, cebada, trigo y frijol mungo tolerantes a la sequía, combinados con ovejas y cabras. El agua se manejó con flujo gravitacional, cuencas y captación en cuencas, una configuración agropastoril documentada desde el V milenio a. C. La fuente compara oasis de Asia interior y no identifica un único pueblo autor de toda la secuencia.',
      fuentes: [
        { label: 'Brite (2016) — Irrigation in the Khorezm oasis, past and present: a political ecology perspective, Journal of Political Ecology 23: 1-25 (acceso abierto, CC BY)', url: 'https://doi.org/10.2458/v23i1.20177' },
      ],
    },
  ],

  // ── Magreb y Atlas ────────────────────────────────────────────────────────────
  magreb_bosque_mediterraneo: [
    {
      practica: 'Sistema agro-silvo-pastoral del argán en terrazas secas',
      periodo: 'Durante siglos; vigente',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'En Ait Souab-Ait Mansour, el argán se integra con cultivos anuales y perennes, pastoreo y terrazas de piedra seca. Los muros crean suelo cultivable, retienen agua y reducen erosión; depósitos subterráneos matifyia guardan lluvia para atravesar períodos secos. La diversidad de estratos reparte producción entre aceite, forraje, cereal, carne y leña en suelos pobres.',
      fuentes: [
        { label: 'FAO GIAHS — Argan-based agro-sylvo-pastoral system within Ait Souab-Ait Mansour, Morocco', url: 'https://www.fao.org/giahs/giahs-around-the-world/morocco-argan-based-system/en' },
      ],
    },
    {
      practica: 'Farmacopea herbal amazigh con continuidad documentada desde el siglo XIII',
      periodo: 'Documentada por Ibn al-Baytar a comienzos del siglo XIII; continuidad verificada en estudios recientes',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'Ibn al-Baytar registró nombres populares bereberes para decenas de plantas en su compendio medieval de sustancias medicinales (siglo XIII). Un estudio comparó esas referencias históricas con publicaciones etnomedícas recientes de zonas de población amazigh del norte de África y estimó que el 60,9 % de las plantas históricamente registradas siguen en uso, con un 78,6 % de nombres comunes homólogos. La transmisión oral amazigh, con escaso acceso a los textos medievales, reduce la posibilidad de que la continuidad sea el resultado de la lectura de fuentes escritas en lugar del conocimiento propio.',
      fuentes: [
        { label: 'Leto, Touwaide & Pieroni (2025) — Persistence of Use Among Amazigh People of Medicinal Plants Documented by Ibn al-Baytar, J Ethnobiol Ethnomed', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11821241/' },
      ],
    },
  ],
  magreb_estepa_alfa: [
    {
      practica: 'Derechos consuetudinarios para rotar pastoreo en estepa',
      periodo: 'Desarrollado a lo largo de siglos; vigente',
      tipo: 'ganaderia',
      vigencia: 'en_uso',
      detalle:
        'En AbbouLakhal y Figuig, el uso de pastizales se organiza mediante territorios pastorales reconocidos y consenso tribal, complementando el oasis cultivado. Los rebaños aprovechan grandes estepas extensivas sin convertirlas en parcelas permanentes, mientras las reglas de acceso reducen sobreuso y conflicto. El sistema funciona porque la movilidad y el derecho de uso se diseñan juntos, no como decisiones separadas.',
      fuentes: [
        { label: 'FAO GIAHS — The ksour of Figuig: oasis and pastoral culture around social management of water and land', url: 'https://www.fao.org/giahs/giahs-around-the-world/morocco-ksour-figuig-oasis/en' },
      ],
    },
    {
      practica: 'Herbolaria hepática tradicional en las comunidades rurales del noreste de Marruecos',
      periodo: 'Documentada en entrevistas de campo entre octubre de 2020 y enero de 2022',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'En comunidades rurales del noreste de Marruecos, 189 informantes documentaron 45 especies de plantas de 26 familias utilizadas para tratar enfermedades hepáticas. Las familias más representadas son Asteraceae, Lamiaceae y Apiaceae. El estudio realizó una validación bibliométrica de los usos hepatoprotectores documentados y registró el saber de comunidades con acceso limitado a servicios de salud modernos.',
      fuentes: [
        { label: 'Bencheikh, Elbouzidi & Baraich (2024) — Ethnobotanical survey and scientific validation of liver-healing plants in northeastern Morocco, Front Pharmacol', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11420034/' },
      ],
    },
  ],
  atlas_conifera_montana: [
    {
      practica: 'Oasis frío con rotación, agroforestería y ganadería integrada',
      periodo: 'Durante siglos; vigente',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'En Imilchil-Amellago, pequeñas parcelas fértiles junto al río combinan cereal, hortalizas y frutales con pasturas montanas. La rotación y la agroforestería reparten riesgo climático, mientras el estiércol conecta el rebaño con la fertilidad de los cultivos. El mosaico concentra la agricultura donde hay agua y conserva el resto como pastizal de uso estacional.',
      fuentes: [
        { label: 'FAO GIAHS — Oases System in Atlas Mountains, Morocco', url: 'https://www.fao.org/giahs/giahs-around-the-world/morocco-cold-oases-system/en' },
      ],
    },
  ],
  alto_atlas_enebro: [
    {
      practica: 'Agdal: cierre estacional de pasturas de altura',
      periodo: 'Práctica tradicional de larga duración; vigente',
      tipo: 'ganaderia',
      vigencia: 'en_uso',
      detalle:
        'El agdal de Imilchil-Amellago cierra sectores de pastura durante el crecimiento y la semillazón, y los reabre cuando la vegetación puede soportar el ganado. La presentación técnica de FAO documenta cierres de marzo a junio y apertura posterior para vacunos y caballos. El criterio de diseño es reservar superficie y calendario antes de que falte forraje, manteniendo zonas de descanso reconocibles para toda la comunidad.',
      fuentes: [
        { label: 'FAO GIAHS — Oases System in Atlas Mountains of Morocco (technical presentation)', url: 'https://www.fao.org/fileadmin/templates/giahs/Presentations/beijing/Seddik_Saidi-Oases_System_in_Altas_Mountains_of_Morocco.pdf' },
      ],
    },
  ],

  // ── Sahara y sus oasis ────────────────────────────────────────────────────────
  sahara_norte_estepa: [
    {
      practica: 'Khettara y turnos de agua medidos por tiempo',
      periodo: 'Construido y ajustado durante siglos; vigente',
      tipo: 'agua',
      vigencia: 'en_uso',
      detalle:
        'En Figuig, galerías khettara conducen agua del acuífero por gravedad a estanques y canales del oasis. El derecho se mide en tiempo de flujo —kharrouba— y no en volumen, de modo que cada usuario recibe un turno sin poder extraer más agua que la disponible. El mantenimiento rotativo twiza vincula infraestructura, reparto y trabajo colectivo en una sola regla operativa.',
      fuentes: [
        { label: 'FAO GIAHS — The ksour of Figuig: oasis and pastoral culture around social management of water and land', url: 'https://www.fao.org/giahs/giahs-around-the-world/morocco-ksour-figuig-oasis/en' },
      ],
    },
  ],
  chotts_sebkhas: [
    {
      practica: 'Ghout: palmeras plantadas junto a la capa freática',
      periodo: 'Desde el siglo XV; vigente pero amenazado',
      tipo: 'agua',
      vigencia: 'en_retroceso',
      detalle:
        'En Oued Souf se excava una depresión en la duna hasta acercar las raíces de las palmeras al nivel freático, evitando bombeo. Bajo las palmeras se cultivan frutales y hortalizas; barreras de hojas frenan arena y el hueco se limpia periódicamente según dirección y velocidad del viento. El sistema ahorra energía, pero el bombeo regional y el drenaje deficiente están secando o anegando ghouts.',
      fuentes: [
        { label: 'FAO GIAHS — Ghout Oasis System, El Oued, Algeria', url: 'https://www.fao.org/giahs/giahs-around-the-world/algeria-ghout-oasis-system/en' },
      ],
    },
  ],
  sahara_oriental: [
    {
      practica: 'Oasis de Siwa con policultivo en tres alturas',
      periodo: 'Área agraria reconocida como muy antigua; vigente',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'En Siwa, palmeras datileras forman el estrato alto, olivos y otros frutales el intermedio, y hortalizas, forrajes o cereal ocupan el piso bajo. La estructura reduce viento y radiación, aumenta humedad relativa y crea un microclima donde pueden crecer cultivos que no soportarían el desierto abierto. Un supervisor tradicional organiza horarios precisos de apertura y cierre de canales.',
      fuentes: [
        { label: 'FAO GIAHS — Dates Production System in Siwa Oasis, Egypt', url: 'https://www.fao.org/giahs/giahs-around-the-world/egypt-siwa-oasis-dates-system/en' },
      ],
    },
  ],
  nilo_delta: [
    {
      practica: 'Riego de cuenca con la inundación anual del Nilo',
      periodo: 'Sistema histórico anterior a la presa de Asuán; reemplazado por riego perenne en el siglo XX',
      tipo: 'agua',
      vigencia: 'historica',
      detalle:
        'La agricultura histórica del valle y delta retenía la crecida anual en cuencas delimitadas para que el agua infiltrara y depositara limo antes de regresar al río. El sistema alineaba calendario de siembra, relieve y fertilidad con un pulso anual, sin exigir bombeo continuo. La presa alta de Asuán permitió riego perenne y terminó con ese régimen como base productiva.',
      fuentes: [
        { label: 'Vidal, Comeau, Plusquellec y Gadelle (2001) — Case Studies on Water Conservation in the Mediterranean Region, FAO/IPTRID, Roma (el caso de Egipto, p. 44)', url: 'https://www.fao.org/4/y1275e/y1275e00.pdf' },
      ],
    },
  ],
  sahara_sur: [
    {
      practica: 'Movilidad pastoral entre pasturas húmedas y secas',
      periodo: 'Desarrollada hace unos 7.000 años en el norte de África; vigente',
      tipo: 'ganaderia',
      vigencia: 'en_uso',
      detalle:
        'La síntesis de FAO sitúa el desarrollo del pastoralismo norteafricano hace unos siete milenios como respuesta a una aridez creciente e imprevisible. Mover el rebaño permite usar áreas secas durante la estación húmeda y reservar sectores más húmedos para la estación seca, siguiendo agua y forraje en lugar de forzar una carga fija. Es una estrategia territorial: requiere corredores y acuerdos de acceso, no sólo rotación dentro de un potrero.',
      fuentes: [
        { label: 'FAO (2018) — Pastoralism in Africa’s Drylands: Reducing Risks, Addressing Vulnerability and Enhancing Resilience, Roma (repositorio abierto de la FAO)', url: 'https://openknowledge.fao.org/handle/20.500.14283/ca1312en' },
      ],
    },
    {
      practica: 'Plantas medicinales tradicionales de Mauritania en la encrucijada sahariana',
      periodo: 'Revisión de literatura 1950–2025; conocimiento en la encrucijada de culturas subsahariana y árabo-bereber',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'Una revisión de la literatura entre 1950 y 2025 documenta el conocimiento tradicional de plantas medicinales en Mauritania, país en la encrucijada de culturas subsahariana y árabo-bereber. A pesar de poseer una de las floras más reducidas del áfrica subsahariana, Mauritania presenta un conocimiento medicinal especialmente rico. El estudio confirma que la región es severamente subdocumentada y aporta el análisis intercultural más detallado sobre el uso medicinal de plantas en el país.',
      fuentes: [
        { label: 'Yebouk, Redouan & Benítez (2025) — Review and cross-cultural analysis of medicinal plants traditionally used in Mauritania, Front Pharmacol', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12849380/' },
      ],
    },
  ],
  sahara_costa_atlantica: [
    {
      practica: 'Pesca imraguen de mújol a pie con red de hombro',
      periodo: 'Registrada por exploradores portugueses desde el siglo XV; vigente',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'Los imraguen del Banc d’Arguin viven casi exclusivamente de los cardúmenes migratorios: pescan a pie con red de hombro para el mújol y con red de espera desde lanchas tradicionales a vela para la corvina. La evaluación patrimonial describe sus técnicas como no modificadas desde que las registraron los exploradores portugueses del siglo XV, e incluye entre ellas la colaboración con delfines salvajes para acorralar los cardúmenes de mújol. Unos 500 imraguen viven en siete aldeas dentro del parque y sostienen su economía con esa pesca de subsistencia.',
      fuentes: [
        { label: 'IUCN / UNESCO World Heritage Centre (1989) — Banc d’Arguin National Park 506, advisory body evaluation', url: 'https://whc.unesco.org/archive/advisory_body_evaluation/506.pdf' },
        { label: 'FAO — Les ressources halieutiques de la ZEE mauritanienne: description des pêcheries imraguen', url: 'https://www.fao.org/4/r9048f/R9048F02.htm' },
      ],
    },
  ],
  mar_rojo_costa_desierto: [
    {
      practica: 'Poda y cuidado nómada de acacias forrajeras',
      periodo: 'Representada desde el Reino Nuevo egipcio (1539-1075 a. C.); todavía practicada en el siglo XXI',
      tipo: 'ganaderia',
      vigencia: 'en_retroceso',
      detalle:
        'Pastores nómadas hadandawa, amar ar, bishaari, ababda y maʿaza de las colinas del mar Rojo cosechan forraje de Acacia tortilis sacudiendo las ramas con el cayado y podándolas. La poda se hace sobre la subespecie raddiana y nunca sobre la subespecie tortilis, que no rebrota bien después de cortada; se corta para alimentar a los animales o para renovar árboles secos, débiles o demasiado crecidos, con procedimientos que los beja llaman waak, los ababda janii y los maʿaza tahsiin. Los autores señalan que sacudir y podar para cosechar forraje son prácticas antiguas, representadas ya en el Reino Nuevo egipcio, y que sigan en uso sugiere que estos pueblos desarrollaron hace mucho técnicas eficaces y sostenibles en lugar de sobreexplotar un árbol del que dependen. La sedentarización y la pérdida de vigencia de las leyes tribales están debilitando esa continuidad.',
      fuentes: [
        { label: 'Hobbs et al. (2014) — Acacia trees on the cultural landscapes of the Red Sea Hills, Biodiversity and Conservation 23', url: 'https://link.springer.com/article/10.1007/s10531-014-0755-x' },
      ],
    },
  ],
  mar_rojo_mangle: [
    {
      practica: 'Recolección y pesca de manglar con transporte en dromedario',
      periodo: 'Trabajo de campo entre 1992 y 1997; vigente al momento del estudio',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'En torno a la aldea de Agetai, costa sudanesa del mar Rojo, grupos beja recolectaban madera a la deriva, manglar y gasterópodos y también pescaban. El dromedario permitía llegar en grupo a bajos fangosos, arena, arrecifes e islas someras, transportar recursos y cruzar sólo cuando viento, marea y corriente lo permitían. Quince sitios estaban bajo derechos territoriales colectivos y otros grupos necesitaban permiso de los residentes ejllab, de modo que la práctica incluye reglas de acceso además de transporte.',
      fuentes: [
        { label: 'Nawata (2001) — Coastal Resource Use by Camel Pastoralists: A Case Study of Gathering and Fishing Activities among the Beja in Eastern Sudan, Nilo-Ethiopian Studies 7', url: 'https://www.janestudies.org/wp-content/uploads/2018/files/NES_no7%282001%29_Nawata.pdf' },
      ],
    },
  ],

  // ── Macizos centrales del Sahara ──────────────────────────────────────────────
  ahaggar_tassili: [
    {
      practica: 'Ganadería documentada por arte rupestre y recintos',
      periodo: 'Entre 6000 a.C. y los primeros siglos de nuestra era',
      tipo: 'ganaderia',
      vigencia: 'historica',
      detalle:
        'En Tassili n’Ajjer, miles de pinturas, grabados, habitaciones, túmulos y recintos registran el pasaje de fauna silvestre a escenas de vida pastoril y, más tarde, caballos y camellos. El registro muestra que la producción animal se adaptó a cambios prolongados de clima y disponibilidad de agua. No permite reconstruir un calendario exacto de pastoreo, por lo que la entrada conserva sólo lo que la evidencia visual y arqueológica sostiene.',
      fuentes: [
        { label: 'UNESCO World Heritage Centre — Tassili n\'Ajjer', url: 'https://whc.unesco.org/en/list/179' },
      ],
    },
    {
      practica: 'Recolección de plantas silvestres y cereales en el Sáhara verde del Holoceno',
      periodo: 'Holoceno temprano y medio (aprox. 9000–5000 a.P.); evidencia arqueobotanica del Sáhara verde',
      tipo: 'recoleccion',
      vigencia: 'historica',
      detalle:
        'Una revisión arqueobotanica del Sáhara verde del Holoceno documenta que las plantas silvestres dominaron la explotación vegetal humana en ese período, incluidos cereales silvestres. El análisis integra datos de pólenes, semillas, madera, moléculas orgánicas y malas hierbas. Los resultados describen trayectorias complejas de adaptación antes y después de la desertificación, con cambios en el tipo y la intensidad de la explotación vegetal. El estudio ilustra la resiliencia de los grupos humanos frente al cambio ambiental en el Sahara.',
      fuentes: [
        { label: 'Florenzano, Zappa & Mercuri (2025) — Complex pathways in plant–human relationships in changing environments in the Early–Mid Holocene Sahara, Philos Trans R Soc Lond B', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12079128/' },
      ],
    },
  ],

  // ── Canada oriental y el San Lorenzo ──────────────────────────────────────────
  san_lorenzo_tierras_bajas: [
    {
      practica: 'Milpa iroquesa de maíz, poroto y calabaza',
      periodo: 'Desde al menos el siglo XIII; práctica histórica documentada en la época de Jacques Cartier',
      tipo: 'cultivo',
      vigencia: 'historica',
      detalle:
        'Los iroqueses del San Lorenzo cultivaban maíz, porotos y calabazas en aldeas semipermanentes y sembraban al comienzo del verano. La combinación aprovechaba verticalmente el espacio: el maíz servía de soporte, el poroto trepaba y la calabaza cubría el suelo. Los restos de maíz más antiguos hallados en el valle y citados por Parques Canadá datan del siglo XIII.',
      fuentes: [
        { label: 'Parques Canadá — La agricultura de los iroqueses del San Lorenzo', url: 'https://parks.canada.ca/lhn-nhs/qc/cartierbrebeuf/culture/autochtone-indigenous/natcul6' },
      ],
    },
  ],

  // ── Columbia Britanica y el interior seco ─────────────────────────────────────
  columbia_britanica_interior: [
    {
      practica: 'Quemas culturales de baja severidad en Ne Sextsine',
      periodo: 'Documentadas entre 1550 y 1982; fuertemente reducidas desde la colonización',
      tipo: 'fuego',
      vigencia: 'en_retroceso',
      detalle:
        'El pueblo T\'exelc, hoy Williams Lake First Nation, aplicó fuego frecuente alrededor de la aldea, campamentos y corredores de tránsito de Ne Sextsine. Las quemas de baja severidad mantenían un mosaico abierto y productivo, con intervalos medianos de dieciocho años a escala de parcela. El estudio combina dendrocronología, carbón del suelo y conocimiento ecológico T\'exelc, y registra el quiebre asociado a la colonización.',
      fuentes: [
        { label: 'Copes-Gerbitz, Daniels y Hagerman (2022) — The contribution of Indigenous stewardship to an historical mixed-severity fire regime in British Columbia, Canada, Ecological Applications 33(3) (copia abierta en PubMed Central)', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10078449/' },
      ],
    },
    {
      practica: 'Cosecha selectiva de bulbos de camas con reimplante de los menores',
      periodo: 'Más de 4.000 años de evidencia arqueológica en la Meseta Columbia; vigente',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'Las comunidades de la Meseta Columbia recogían bulbos maduros de camas (Camassia quamash) y devolvían al suelo los que no alcanzaban el tamaño mínimo y las cápsulas de semilla. Quemar el campo después de la cosecha aireaba el suelo y eliminaba competidoras. El análisis arqueobotánico de Pend Oreille Valley —con el pueblo Kalispel— muestra que la cosecha selectiva quedó firmemente establecida hace 1.000 años y que el patrón de bulbos recuperados distingue recolección de manejo deliberado.',
      fuentes: [
        { label: 'Carney et al. (2021) — Harvesting strategies as evidence for 4000 years of camas (Camassia quamash) management in the North American Columbia Plateau, Royal Society Open Science 8: 202213', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8059633/' },
      ],
    },
  ],
  okanagan_bosque_seco: [
    {
      practica: 'Quema cultural syilx de baja intensidad',
      periodo: 'Anterior a la colonización; actualmente en recuperación mediante quemas culturales y prescritas',
      tipo: 'fuego',
      vigencia: 'en_uso',
      detalle:
        'El pueblo syilx Okanagan realizaba quemas controladas y regulares de baja intensidad en sus territorios secos. El fuego renovaba plantas alimenticias y medicinales, reducía combustibles y conservaba claros dentro del bosque. Tras décadas de supresión colonial, las comunidades están recuperando la práctica en colaboración con equipos técnicos y autoridades provinciales.',
      fuentes: [
        { label: 'Forest Enhancement Society of British Columbia (2025) — Indigenous-led cultural and prescribed fire', url: 'https://fesbc.ca/wp-content/uploads/2025/09/2025-Special-Report.pdf' },
        { label: 'Okanagan Nation Alliance — Munro prescribed burns', url: 'https://syilx.org/projects/munro-prescribed-burns/' },
      ],
    },
  ],
  haida_gwaii_hipermaritimo: [
    {
      practica: 'Jardines haida de trébol de raíz',
      periodo: 'Documentados etnográficamente a fines del siglo XIX; sin confirmación arqueológica de cultivo anterior',
      tipo: 'cultivo',
      vigencia: 'historica',
      detalle:
        'Los haida despejaban piedras de parcelas costeras destinadas al trébol de raíz y cercaban los jardines para protegerlos. La práctica muestra una modificación deliberada y mantenida del suelo para una planta alimenticia perenne. Parques Canadá aclara que la descripción procede de Charles Newcombe a fines del siglo XIX y que las excavaciones citadas no hallaron prueba arqueológica de cultivo, por lo que no se proyecta hacia una antigüedad mayor.',
      fuentes: [
        { label: 'Parques Canadá — Arqueología en Gwaii Haanas y jardines de trébol haida', url: 'https://parks.canada.ca/pn-np/bc/gwaiihaanas/nature/conservation/culturelles-cultural/archeologie-archaeology/subaquatique-underwater' },
      ],
    },
  ],

  // ── Escudo, taiga y Artico canadiense ─────────────────────────────────────────
  escudo_canadiense_boreal: [
    {
      practica: 'Cosecha ojibwa de manomin desde canoa',
      periodo: 'Durante más de mil años; vigente en comunidades de la región',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'Las comunidades ojibwa cosechan manomin o arroz silvestre en aguas someras y tranquilas del Escudo Canadiense. Una persona impulsa la canoa y otra inclina las panojas sobre la borda y las golpea suavemente, de modo que parte de la semilla cae al agua y regenera el rodal. La placa patrimonial de Manitoba documenta más de mil años de uso alimentario local.',
      fuentes: [
        { label: 'Gobierno de Manitoba — Wild Rice Harvesting / Manomin', url: 'https://www.manitoba.ca/chc/hrb/plaques/plaq1307.html' },
      ],
    },
    {
      practica: 'Sistema ojibwa de cinco principios para la cosecha sustentable',
      periodo: 'Sistema transmitido generacionalmente; documentado en comunidad de Ontario',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'El estudio de caso de una comunidad ojibwa en Ontario identificó cinco principios que estructuran la relación con los recursos silvestres: estaciones (respetar los ciclos estacionales de cada especie), necesidades (cosechar sólo lo necesario), agradecimiento (protocolos de reconocimiento), no desperdicio y compartir. Los principios funcionan juntos como sistema de gestión que limita la extracción y distribuye el producto dentro de la comunidad. Los autores señalan que esos principios permiten construir procesos de consulta intercultural más robustos que los modelos de uso sustentable basados sólo en ciencia occidental.',
      fuentes: [
        { label: 'LaRiviere y Crawford (2013) — Indigenous Principles of Wild Harvest and Management: An Ojibway Community as a Case Study, Human Ecology 41(4): 535-548', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3859892/' },
      ],
    },
  ],
  taiga_canadiense_permafrost: [
    {
      practica: 'Cercos gwich\'in para conducir caribúes',
      periodo: 'Usados hasta aproximadamente 1920; hoy conservados como patrimonio arqueológico y cultural',
      tipo: 'recoleccion',
      vigencia: 'historica',
      detalle:
        'Los gwich\'in construían largas alas de madera que guiaban a los caribúes hacia un corral y luego a un paso estrecho de captura. El sistema concentraba el movimiento de una manada migratoria mediante conocimiento de rutas, relieve y comportamiento animal. Parques Canadá registra cuarenta y seis sitios entre Alaska, Yukón y Territorios del Noroeste, incluidos siete en Vuntut.',
      fuentes: [
        { label: 'Parques Canadá — Caribou fences, Vuntut National Park', url: 'https://parks.canada.ca/pn-np/yt/vuntut/culture/cloture-fence?wbdisable=true' },
      ],
    },
  ],
  tundra_artica_canadiense: [
    {
      practica: 'Caches de piedra para conservar carne de caribú',
      periodo: 'Confirmadas por restos de caribú de aproximadamente 250 y 400 años',
      tipo: 'recoleccion',
      vigencia: 'historica',
      detalle:
        'En Many Caches, estructuras circulares de piedra protegían carne de caribú del sol y de carroñeros hasta que pudiera transportarse o consumirse. La investigación de Parques Canadá incorporó conocimiento Inuvialuit para interpretar y documentar el sitio. Dos fragmentos óseos fechados por radiocarbono sitúan el uso al menos entre hace unos 250 y 400 años.',
      fuentes: [
        { label: 'Parques Canadá — Many Caches: archaeology and Inuvialuit knowledge', url: 'https://www.parks.canada.ca/nature/science/autochtones-indigenous/caches' },
      ],
    },
    {
      practica: 'Conocimiento inuit sobre migración y salud del caribú',
      periodo: 'Saber transmitido generacionalmente; relevado entre 2020 y 2022',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'El estudio de la manada de caribúes Dolphin and Union incorporó entrevistas con cazadores inuit de Nunavut y los Territorios del Noroeste. Los participantes describieron la declinación de la manada, el desplazamiento hacia el este del área de uso y la aparición de organismos parásitos inusuales, todas señales que antecedieron a los relevamientos científicos. El artículo concluye que el conocimiento de los cosechadores ofrece datos de distribución, salud animal y comportamiento no alcanzables por los métodos convencionales de monitoreo, y que su incorporación es parte de la soberanía alimentaria inuit.',
      fuentes: [
        { label: 'Hanke et al. (2023) — Supporting Inuit food sovereignty through collaborative research of an at-risk caribou herd, Frontiers in Sustainable Food Systems 7: 1306521', url: 'https://www.frontiersin.org/journals/sustainable-food-systems/articles/10.3389/fsufs.2023.1306521/full' },
      ],
    },
  ],
  montana_artica_baffin_torngat: [
    {
      practica: 'Inuksuit para orientar desplazamientos y caza',
      periodo: 'Anteriores a la llegada neo-inuit al Ártico oriental hacia fines del siglo XII; con continuidad inuit',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'En la isla de Baffin, los inuksuit y otras estructuras de piedra señalan direcciones, fuentes de alimento, peligros y lugares de espera. Algunas alineaciones también canalizan animales hacia cazadores, convirtiendo el relieve abierto en infraestructura de captura. Parques Canadá documenta su presencia antes de la migración neo-inuit al Ártico oriental y su continuidad dentro de la cultura inuit.',
      fuentes: [
        { label: 'Parques Canadá — Inuksuit on southern Baffin Island', url: 'https://parks.canada.ca/culture/cseh-twih/202343' },
      ],
    },
  ],
  alto_artico_desierto_polar: [
    {
      practica: 'Cachés de alimento para períodos sin caza',
      periodo: 'Ocupación Independence I iniciada hace aproximadamente 4.000 años; uso posterior por poblaciones Thule',
      tipo: 'recoleccion',
      vigencia: 'historica',
      detalle:
        'En Kettle Lake, Quttinirpaaq, las poblaciones Independence I cazaban buey almizclero, pescaban salvelino, reunían sauce para fuego y almacenaban comida en cachés de piedra para cuando escaseaba la caza. Siglos después, las poblaciones Thule —antepasadas de los inuit— también dejaron tres cachés en una cota más baja, con una brecha aproximada de dos mil años entre ambas ocupaciones. La fuente separa ambos conjuntos y declara incierta cualquier movilidad estacional entre costa e interior.',
      fuentes: [
        { label: 'Parks Canada — Kettle Lake Walking Tour, Quttinirpaaq National Park', url: 'https://parks.canada.ca/-/media/pn-np/nu/quttinirpaaq/wet4/pdf/lac-kettle-lake-en.pdf' },
      ],
    },
  ],

  // ── Groenlandia ───────────────────────────────────────────────────────────────
  groenlandia_kalaallit_nunaat: [
    {
      practica: 'Riego y abonado de praderas de heno nórdicas',
      periodo: 'Desde fines del siglo X hasta el siglo XV',
      tipo: 'agua',
      vigencia: 'historica',
      detalle:
        'Los colonos nórdicos del sudoeste de Groenlandia regaban y abonaban campos próximos a las granjas para producir heno. Zanjas y pequeños canales distribuían el deshielo durante los déficits estivales, mientras el estiércol devolvía nutrientes al suelo. El forraje conservado hacía posible mantener ganado estabulado durante el invierno y fue abandonado con la desaparición de los asentamientos medievales.',
      fuentes: [
        { label: 'University of Edinburgh Research Explorer — Insect fossils and irrigation in medieval Greenland', url: 'https://www.research.ed.ac.uk/en/publications/insect-fossils-and-irrigation-in-medieval-greenland/' },
      ],
    },
  ],

  // ── Islas britanicas e Irlanda ────────────────────────────────────────────────
  atlantico_llanura_noroeste: [
    {
      practica: 'Setos sobre talud con zanja de drenaje',
      periodo: 'Configuración dominante establecida entre 1750 y 1850; vigente',
      tipo: 'suelo',
      vigencia: 'en_uso',
      detalle:
        'En Irlanda, muchos setos se plantaron sobre bancos de tierra o piedra construidos con material extraído de una zanja paralela. El conjunto contiene ganado, corta el viento, evacua excedentes y forma corredores de vegetación entre parcelas. Su manejo requiere podas o recepes escalonados para no eliminar simultáneamente refugio y floración en toda la finca.',
      fuentes: [
        { label: 'The Heritage Council — Conserving Hedgerows', url: 'https://www.heritagecouncil.ie/content/files/conserving_hedgerows_2mb.pdf' },
      ],
    },
  ],
  campina_calcarea_inglesa: [
    {
      practica: 'Rotación ovino-cereal sobre pastizal calcáreo',
      periodo: 'Durante aproximadamente 3.000 años; persiste bajo nuevas formas de producción y conservación',
      tipo: 'ganaderia',
      vigencia: 'en_uso',
      detalle:
        'En South Downs, las ovejas pastaban el césped calcáreo y luego se encerraban de noche sobre campos arables. El estiércol transfería fertilidad desde la pastura hacia el cereal y el pastoreo mantenía una cubierta corta y diversa. La separación moderna entre ganadería y agricultura debilitó el ciclo, aunque el pastoreo ovino sigue siendo central para conservar el paisaje.',
      fuentes: [
        { label: 'South Downs National Park — Sustainable meat production and sheep-and-corn husbandry', url: 'https://www.southdowns.gov.uk/providing-a-local-solution-to-sustainable-meat-production-in-the-south-downs/' },
      ],
    },
    {
      practica: 'Ocupación mesolítica de claros en el bosque calcáreo del entorno de Stonehenge',
      periodo: 'Durante aproximadamente 4.000 años antes del período neolítico; evidencia sedaDNA y polínica',
      tipo: 'recoleccion',
      vigencia: 'historica',
      detalle:
        'El yacimiento de Blick Mead, en la confluencia de la llanura calcárea de Salisbury y el río Avon, muestra que cazadores-recolectores ocuparon un claro en el bosque caducifolio durante unos 4.000 años antes de la construcción de Stonehenge. El análisis de sedaDNA, palinología y geoarqueología documenta la presencia de aurochs, ciervos y humanos en un entorno semiabierto. Los resultados apoyan la continuidad entre las comunidades mesolíticas y los constructores neolíticos, y muestran que el paisaje calcáreo ya era un espacio de uso antes de la llegada de la agricultura.',
      fuentes: [
        { label: 'Jacques et al. (2022) — Life before Stonehenge: The hunter-gatherer occupation of Blick Mead, PLOS ONE', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9045597/' },
      ],
    },
  ],
  atlantico_norte_turberas: [
    {
      practica: 'Rotación de machair con algas, barbecho y pastoreo estacional',
      periodo: 'Durante más de mil años; vigente',
      tipo: 'suelo',
      vigencia: 'en_uso',
      detalle:
        'Los crofters de las Hébridas cultivan franjas del machair arenoso en rotación y dejan otras en barbecho y pastoreo estacional. Las algas aportan nutrientes y materia orgánica sin herbicidas, mientras el descanso mantiene la fertilidad y la flora del pastizal. La alternancia espacial impide que toda la llanura costera pierda cobertura al mismo tiempo.',
      fuentes: [
        { label: 'NatureScot — Scottish machair management', url: 'https://presscentre.nature.scot/news/snh-puts-scottish-machair-on-the-map' },
      ],
    },
    {
      practica: 'Quema rotacional de brezal y turbera (muirburn) en Escocia y norte de Inglaterra',
      periodo: 'Siglos XVIII hasta el presente',
      tipo: 'fuego',
      vigencia: 'en_uso',
      detalle:
        'La quema controlada en parches de brezal en rotaciones de diez a veinticinco años rejuvenece la vegetación, mejora el pasto y crea mosaicos de edades para la fauna. El fuego ha sido empleado durante siglos como herramienta de gestión en tierras altas británicas; el trabajo analizó su papel sobre turberas de cobertura, señalando efectos sobre el balance de carbono y la diversidad de musgos, y propone marcos de gestión adaptativa.',
      fuentes: [
        { label: 'Davies et al. (2016) — The role of fire in UK peatland and moorland management, Phil Trans R Soc B', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4874417/' },
      ],
    },
  ],
  pinar_caledonio: [
    {
      practica: 'Shieling: trashumancia estival de ganado',
      periodo: 'Durante el período medieval y épocas posteriores; hoy principalmente histórica',
      tipo: 'ganaderia',
      vigencia: 'historica',
      detalle:
        'Comunidades rurales escocesas trasladaban familias y ganado a pasturas estivales de altura, donde usaban pequeñas cabañas o shielings. El movimiento reservaba los campos bajos para producir heno y llevaba el pastoreo hacia forraje que sólo estaba disponible en verano. Los conjuntos arqueológicos conservan cabañas, corrales y relaciones directas con agua y rutas de acceso.',
      fuentes: [
        { label: 'Historic Environment Scotland — Shieling settlement, South Uist', url: 'https://portal.historicenvironment.scot/apex/f?p=1505%3A300%3A%3A%3A%3A%3AVIEWTYPE%2CVIEWREF%3Adesignation%2CSM5332' },
      ],
    },
  ],
  atlantico_templado_oceanico: [
    {
      practica: 'Praderas de agua para producir heno y pasto',
      periodo: 'Desde la Edad Media hasta fines del siglo XIX; supervivencias posteriores puntuales',
      tipo: 'agua',
      vigencia: 'en_retroceso',
      detalle:
        'Agricultores ingleses cortaban canales en la pradera junto a ríos y arroyos para desviar agua y hacerla correr sobre el pasto, que quedaba cubierto de limo fértil. Los canales se diseñaban para poder bloquearse o abrirse y así controlar el flujo. El sistema aumentaba la cosecha de heno y dejaba un pastoreo más rico una vez cortada la hierba, y tomaba formas distintas según la región.',
      fuentes: [
        { label: 'English Heritage — History of Meadows', url: 'https://www.english-heritage.org.uk/learn/histories/history-of-meadows/' },
        { label: 'Historic England (2018) — Water Meadows: Introductions to Heritage Assets', url: 'https://historicengland.org.uk/images-books/publications/iha-water-meadows/' },
      ],
    },
    {
      practica: 'Herbolaria medicinal céltica conservada en el manuscrito galés Meddygon Myddfai',
      periodo: 'Registrado en el manuscrito medieval galés; compilado hacia el siglo XIII',
      tipo: 'recoleccion',
      vigencia: 'historica',
      detalle:
        'El manuscrito médico medieval galés Meddygon Myddfai (recetas 1-188) preservó preparaciones herbales de tradición céltica distintas de las continentales y anglosajonas: mayor uso de suero de leche y cenizas como vehículos. El análisis identifica hasta seis plantas hipotéticamente atribuibles a la tradición herbal galesa, incluidas Digitalis purpurea, Prunella vulgaris y Rumex conglomeratus. La fuente no confirma que estas plantas se cultivaran; su presencia puede reflejar recolección silvestre o influencia múltiple.',
      fuentes: [
        { label: 'Wagner (2020) — Celtic Provenance in Traditional Herbal Medicine of Medieval Wales, Front Pharmacol', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7058801/' },
      ],
    },
  ],

  // ── Francia atlantica ─────────────────────────────────────────────────────────
  templado_occidental_europeo: [
    {
      practica: 'Bocage de parcelas cerradas por setos vivos',
      periodo: 'Formado desde fines de la Edad Media y transformado por las mutaciones agrícolas contemporáneas',
      tipo: 'suelo',
      vigencia: 'en_retroceso',
      detalle:
        'En el oeste de Francia, generaciones de agricultores cerraron campos y praderas con setos arbolados, taludes y zanjas. La red reduce viento y escorrentía, separa animales de cultivos y produce leña, sombra y conectividad ecológica. La mecanización y la concentración parcelaria simplificaron muchos paisajes, por lo que se registra como sistema en retroceso y no como un patrón intacto.',
      fuentes: [
        { label: 'INRAE — Le bocage: de la fin du Moyen Âge aux mutations agricoles contemporaines', url: 'https://belinrae.inrae.fr/index.php?id=240642&lvl=notice_display' },
      ],
    },
  ],

  // ── Peninsula iberica ─────────────────────────────────────────────────────────
  cantabrico_atlantico_iberico: [
    {
      practica: 'Terrazas agrarias para conservar suelo y agua',
      periodo: 'Desde los primeros siglos de la Alta Edad Media; con sectores aún cultivados y otros abandonados',
      tipo: 'suelo',
      vigencia: 'en_retroceso',
      detalle:
        'En Galicia, muros y rellenos transformaron laderas en superficies de cultivo más profundas y estables. La sucesión de bancales frena escorrentía, retiene sedimento y agua y limita la erosión en pendientes húmedas. La investigación del CSIC sitúa el origen del sistema regional en los primeros siglos altomedievales, sin atribuirlo a un pueblo específico.',
      fuentes: [
        { label: 'Ballesteros-Arias (2020), Universidad del País Vasco / INCIPIT-CSIC — El paisaje rural gallego', url: 'https://www.incipit.csic.es/es/produccion_cientifica/trabajo_academico/tesis-de-doctorado/el-paisaje-rural-gallego-la-arqueologia-y-la-etnografia-como-metodos-de-estudio-sobre-su-genesis-y-t1070' },
        { label: 'Revista Pirineos-CSIC — Terrazas agrícolas y conservación del suelo y el agua', url: 'https://pirineos.revistas.csic.es/index.php/pirineos/article/view/302' },
      ],
    },
    {
      practica: 'Pastoreo trashumante de ovejas en las sierras cantábricas',
      periodo: 'Sistema estacional con siglos de historia; vigente durante el estudio',
      tipo: 'ganaderia',
      vigencia: 'en_uso',
      detalle:
        'En las montañas cantábricas del noroeste de España, rebaños de ovejas extensivas se desplazan estacionalmente entre regiones con productividad complementaria de pastos. El estudio compara parcelas con pastoreo trashumante activo y parcelas donde el sistema fue abandonado, y encuentra que la trashumancia mantiene al mismo tiempo biodiversidad, producción forrajera, captura de carbono y fertilidad del suelo. El abandono del sistema reduce todas esas funciones ecosistémicas simultáneamente.',
      fuentes: [
        { label: 'Fernández-Guisuraga et al. (2022) — Transhumant Sheep Grazing Enhances Ecosystem Multifunctionality in Productive Mountain Grasslands, Frontiers in Ecology and Evolution 10: 861611', url: 'https://www.frontiersin.org/journals/ecology-and-evolution/articles/10.3389/fevo.2022.861611/full' },
      ],
    },
  ],
  montano_iberico: [
    {
      practica: 'Acequias de careo para recargar acuíferos de montaña',
      periodo: 'Operativas desde al menos el siglo XI; todavía mantenidas por comunidades de regantes',
      tipo: 'agua',
      vigencia: 'en_uso',
      detalle:
        'En Sierra Nevada, acequias sin revestir desvían agua de deshielo y arroyos hacia laderas permeables durante la estación húmeda. El agua se infiltra y reaparece semanas o meses después en manantiales y cursos más bajos, ampliando la disponibilidad estival. Las comunidades de regantes limpian canales y abren o cierran derivaciones según nieve, suelo y demanda.',
      fuentes: [
        { label: 'Universidad de Granada — El sistema de recarga de las acequias de careo', url: 'https://canal.ugr.es/noticia/sierra-nevada-sistema-recarga-agua-subterranea-mas-antiguo-europa/' },
      ],
    },
    {
      practica: 'Trashumancia estacional de ganado en rutas ibéricas',
      periodo: 'Documentada desde la Edad Media; inscrita por UNESCO en 2019 y ampliada en 2023',
      tipo: 'ganaderia',
      vigencia: 'en_uso',
      detalle:
        'En la península ibérica, cañadas y cordeles conectan pastos de invierno en llanuras y costa con dehesas y pastizales de verano en sierras. Los rebaños se desplazan a pie dos veces al año, y el conocimiento de rutas, aguadas, condiciones del suelo y calendarios climáticos se transmite entre generaciones. España figura como uno de los países fundadores del elemento multinacional inscrito por UNESCO, que abarca hoy nueve países europeos.',
      fuentes: [
        { label: 'UNESCO Patrimonio Cultural Inmaterial — Transhumance, the seasonal droving of livestock (RL/01964, 2019/2023)', url: 'https://ich.unesco.org/en/RL/transhumance-the-seasonal-droving-of-livestock-01964' },
      ],
    },
  ],
  semiarido_sureste_iberico: [
    {
      practica: 'Regadío histórico escalonado de Cojáyar',
      periodo: 'Configurado y reconfigurado entre los siglos XVI y XXI',
      tipo: 'agua',
      vigencia: 'en_retroceso',
      detalle:
        'En Cojáyar, la captación y conducción por gravedad distribuyó agua escasa entre bancales de una montaña semiárida. La red enlaza fuente, acequias, depósitos y parcelas, y su funcionamiento depende tanto de la topografía como de turnos y mantenimiento colectivo. El estudio histórico muestra cinco siglos de ajustes, además de abandono parcial y pérdida de continuidad en tramos recientes.',
      fuentes: [
        { label: 'Estudios Geográficos-CSIC — Paisaje histórico del regadío de Cojáyar', url: 'https://estudiosgeograficos.revistas.csic.es/index.php/estudiosgeograficos/article/download/1117/1623?inline=1' },
      ],
    },
    {
      practica: 'Cestera vegetal de cazadores-recolectores y primeros agricultores en Cueva de los Murciélagos',
      periodo: 'Entre c. 7500 y 4200 cal a.C.; materiales hallados en contexto funerario',
      tipo: 'recoleccion',
      vigencia: 'historica',
      detalle:
        'El yacimiento funerario de Cueva de los Murciélagos (Albuñol, Iberia meridional), descubierto en el siglo XIX, contenía los objetos de cestera mejor conservados del sur de Europa, junto a sandalias y un mazo de madera. Setenta y seis dataciones 14C sitúan el conjunto entre c. 7500 y 4200 cal a.C. y abarcan comunidades cazadoras-recolectoras y las primeras agricultoras de la región. El trabajo vegetal para cestera no era práctico exclusivo de ningún modo de vida particular, sino un saber compartido en la transición hacia la producción de alimentos.',
      fuentes: [
        { label: 'Francisco et al. (2023) — The earliest basketry in southern Europe, Sci Adv', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10530072/' },
      ],
    },
  ],

  // ── Italia y el Adriatico ─────────────────────────────────────────────────────
  po_llanura_aluvial: [
    {
      practica: 'Bonificación hidráulica renacentista del delta del Po',
      periodo: 'Entre los siglos XIV y XVI; trazado todavía reconocible y mantenido',
      tipo: 'agua',
      vigencia: 'en_uso',
      detalle:
        'La familia Este impulsó el drenaje de grandes extensiones pantanosas del delta del Po y creó canales, caminos y fincas agrícolas. La red convirtió humedales en tierras productivas y organizó conjuntamente evacuación, circulación y control del agua. UNESCO señala que la trama renacentista sigue siendo reconocible, aunque hoy depende de infraestructura y mantenimiento hidráulico contemporáneos.',
      fuentes: [
        { label: 'UNESCO World Heritage Centre — Ferrara, City of the Renaissance, and its Po Delta', url: 'https://whc.unesco.org/en/list/733/' },
      ],
    },
    {
      practica: 'Recolección de plantas silvestres comestibles en las islas de la laguna de Venecia',
      periodo: 'Documentado entre 2022 y 2025 en Sant’Erasmo y Vignole',
      tipo: 'recoleccion',
      vigencia: 'en_retroceso',
      detalle:
        'Las islas de Sant’Erasmo y Vignole son refugios bioculturales del delta del Po donde 18 agricultores y 31 pescadores fueron entrevistados entre 2022 y 2025. Se documentaron 39 taxones de plantas silvestres comestibles con preparaciones culinarias y datos de comercialización. El 94 % de los agricultores utiliza plantas silvestres (70 % también las vende), nombrando los 39 taxones, mientras que sólo el 10 % de los pescadores reconocía alguna planta silvestre. El 35 % de los usos documentados no habían sido registrados previamente a escala regional o nacional. La brecha de conocimiento entre agricultores y pescadores revela que el saber está ligado al contacto cotidiano con el suelo y la vegetación de la laguna.',
      fuentes: [
        { label: 'Floridia, Mendoza, Fantinato, Zocchi et al. (2026) — Local farmers, custodians of wild food plant knowledge and uses in the touristified Venice Lagoon, J Ethnobiol Ethnomed', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13185300/' },
      ],
    },
  ],
  apeninos_montano: [
    {
      practica: 'Trashumancia por tratturi entre montaña y llanura',
      periodo: 'Con trazas prerromanas, ampliadas en época romana y reutilizadas durante siglos',
      tipo: 'ganaderia',
      vigencia: 'en_retroceso',
      detalle:
        'Los pastores trasladaban rebaños por una red de amplias vías pecuarias entre pasturas altas estivales y llanuras de invierno. La movilidad seguía la estacionalidad del forraje y evitaba sostener el ganado todo el año en un único piso ecológico. UNESCO documenta origen prerromano y ampliación romana de la red, hoy conservada de manera fragmentaria.',
      fuentes: [
        { label: 'UNESCO World Heritage Centre — The Transhumance Routes', url: 'https://whc.unesco.org/en/tentativelists/5005/' },
      ],
    },
    {
      practica: 'Monte bajo de castaño con ciclos cortos de tala',
      periodo: 'Con siglos de continuidad en los Apeninos; activo hasta la Segunda Guerra Mundial; en recuperación reciente',
      tipo: 'suelo',
      vigencia: 'en_retroceso',
      detalle:
        'El monte bajo de castaño (ceduo) implica cortar los tallos hasta la cepa y dejar que rebroten desde la raíz, produciendo varas en ciclos de ocho a diez años. La práctica sostuvo comunidades rurales de los Apeninos durante siglos mediante madera para herramientas, estacas, carbón y tanino. El artículo italiano describe el abandono de casi todos los cedui después de 1945 por desplazamiento de mano de obra, el consecuente sobreenvejecimiento de las masas y la recuperación reciente de interés en algunos predios.',
      fuentes: [
        { label: 'Mairota et al. (2016) — Opportunities for coppice management at the landscape level: the Italian experience, iForest — Biogeosciences and Forestry 9: 775-782', url: 'https://iforest.sisef.org/contents/?id=ifor1865-009' },
      ],
    },
  ],
  mediterraneo_italiano_insular: [
    {
      practica: 'Vid ad alberello en hoyo protector',
      periodo: 'Práctica transmitida entre generaciones y vigente; inscrita por UNESCO en 2014',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'En Pantelleria, cada vid se planta dentro de una concavidad y se poda en seis ramas radiales próximas al suelo. La forma reduce exposición al viento, recoge humedad y permite que la planta soporte sequía y radiación intensa. Todo el ciclo se realiza manualmente y el conocimiento continúa dentro de la comunidad isleña.',
      fuentes: [
        { label: 'UNESCO Intangible Cultural Heritage — Vite ad alberello of Pantelleria', url: 'https://ich.unesco.org/en/RL/traditional-agricultural-practice-of-cultivating-the-vite-ad-alberello-head-trained-bush-vines-of-the-community-of-pantelleria-00720?RL=00720&lang=en' },
      ],
    },
    {
      practica: 'Etnofarmacobotánica de la subregión histórica de Marmilla (Cerdeña)',
      periodo: 'Conocimiento transmitido oralmente durante siglos; entrevistas contemporáneas',
      tipo: 'recoleccion',
      vigencia: 'en_retroceso',
      detalle:
        'En la subregión de Marmilla (centro-sur de Cerdeña), 145 entrevistas semiestructuradas documentaron 137 plantas medicinales de 62 familias; el 57,3 % son taxones exclusivos de la cuenca mediterránea. Las partes más usadas son las hojas (49 %) y la preparación más frecuente es la decocción (50 %). Es el mayor número de taxones medicinales documentado en Cerdeña con esa metodología. El aislamiento prolongado y la longevidad extrema de los habitantes de Marmilla convirtieron la subregión en un sitio clave para documentar el conocimiento botánico tradicional transmitido oralmente, que está en rápido declive por cambios socioeconómicos recientes.',
      fuentes: [
        { label: 'Cocco, Maccioni, Sanjust, Falconieri, Farris, Maxia (2022) — Ethnopharmacobotany and Diversity of Mediterranean Endemic Plants in Marmilla Subregion, Sardinia, Plants', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9695302/' },
      ],
    },
  ],
  iliria_adriatico: [
    {
      practica: 'Parcelario griego con muros secos y captación de lluvia',
      periodo: 'Desde el siglo IV a.C.; estructura parcelaria aún legible y parcialmente cultivada',
      tipo: 'agua',
      vigencia: 'en_uso',
      detalle:
        'Los colonos griegos organizaron la llanura de Stari Grad en parcelas rectangulares separadas por muros de piedra seca. Canales, cisternas y pequeñas obras recuperaban lluvia, mientras la geometría permitía cultivar vid y olivo en un suelo pedregoso. La trama ha mantenido su escala básica durante unos veinticuatro siglos, aunque con cambios de cultivo y propiedad.',
      fuentes: [
        { label: 'UNESCO World Heritage Committee — Stari Grad Plain decision', url: 'https://whc.unesco.org/en/decisions/1490' },
      ],
    },
    {
      practica: 'Recolección de verduras silvestres en la costa dálmata de Croacia',
      periodo: 'Documentado entre 2012 y 2023 en 502 entrevistas',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'Dos especies de verduras de hoja con historia de recolección silvestre y cultivo en la costa adriática croata: Soda inermis (barrilla) registrada en 20 entrevistas de 11 localidades de Dalmacia septentrional e islas cercanas a Zadar, y Bunias erucago documentada en 78 entrevistas de 40 localidades en Dalmacia central y meridional. Soda inermis representa una tradición de cultivo en declive vinculada a nichos ecológicos específicos; Bunias erucago muestra posible proceso de incipiente domesticación. 502 entrevistas de trabajo de campo entre 2012 y 2023 en la costa adriática croata.',
      fuentes: [
        { label: 'Vitasović-Kosić et al. (2026) — On the Use of the Neglected Edible Plants Soda inermis and Bunias erucago on the Adriatic Coast of Croatia, Plants', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13415321/' },
      ],
    },
  ],
  dinaricos_karst: [
    {
      practica: 'Pastoreo con fuego controlado para mantener el saltus',
      periodo: 'Durante siglos; fuerte retroceso desde la segunda mitad del siglo XX',
      tipo: 'fuego',
      vigencia: 'en_retroceso',
      detalle:
        'La síntesis histórica del karst dinárico croata documenta siglos de pastoralismo y el uso deliberado del fuego para mantener el saltus —el matorral de pastoreo— e impedir que volviera a cerrarse como bosque, promoviendo la regeneración del pastizal: el rebrote posterior al fuego es mucho más rico en minerales y proteína, y junto con las sales de la ceniza mejoraba la calidad del forraje. La fuente distingue esos fuegos deliberados de los incendios no controlados, y atribuye la degradación del karst —deforestación y uso insostenible del pastizal— al sobrepastoreo, no a la quema. El abandono rural reciente acumuló combustible y elevó el riesgo de incendio.',
      fuentes: [
        { label: 'Tekić, Fuerst-Bjeliš y Cvitanović (2024) — Landscape Change and Fire Risk in the Croatian Dinaric Karst: Looking Back and Moving Forward, en Environmental Histories of the Dinaric Karst, Environmental History 17 (acceso abierto)', url: 'https://link.springer.com/chapter/10.1007/978-3-031-56089-7_5' },
      ],
    },
    {
      practica: 'Arte del suhozida: muros de piedra seca en el karst dinárico croata',
      periodo: 'Práctica milenaria; inscrita en la lista UNESCO ICH en 2018',
      tipo: 'suelo',
      vigencia: 'en_uso',
      detalle:
        'Los muros de piedra seca —suhozid en croata— articulan terrazas agrícolas, separan parcelas y conforman refugios y cabañas (bunje) en el karst dinárico. Al construir sin mortero, los albañiles ajustan cada piedra para equilibrar la estructura; el muro retiene suelo en pendientes pedregosas, redistribuye la humedad y crea microclimas para cultivos en una zona con escasa tierra arable. La inscripción multinacional de 2018 reconoce el saber técnico compartido; para Croacia abarca las zonas de Dalmacia e Istria, donde la técnica organiza el paisaje agropastoril karst desde hace miles de años.',
      fuentes: [
        { label: 'UNESCO ICH (2018) — Art of dry stone walling, knowledge and techniques (inscripción multinacional con Croacia)', url: 'https://ich.unesco.org/en/RL/art-of-dry-stone-walling-knowledge-and-techniques-01393' },
      ],
    },
  ],

  // ── Balcanes, Egeo y Creta ────────────────────────────────────────────────────
  montana_balcanica_sur: [
    {
      practica: 'Trashumancia estacional entre Pindos y las llanuras',
      periodo: 'Tradición antigua todavía observada cuando fue documentada por FAO',
      tipo: 'ganaderia',
      vigencia: 'en_retroceso',
      detalle:
        'Pastores, entre ellos comunidades valacas, trasladaban ovejas desde invernadas de llanura hacia pastos montanos del Pindos en primavera y regresaban en otoño. El calendario seguía las festividades de San Jorge y San Demetrio y coordinaba ruta, disponibilidad de pasto y trabajo familiar. FAO registra continuidad, pero también el reemplazo parcial por transporte motorizado y asentamiento permanente.',
      fuentes: [
        { label: 'FAO — Transhumant sheep and goat production in Greece', url: 'https://www.fao.org/4/X6508E/X6508E04.htm' },
      ],
    },
    {
      practica: 'Uso medicinal de plantas silvestres en la sierra de Stara Planina (Serbia)',
      periodo: 'Documentado en entrevistas de campo (décadas de 2010-2020); práctica con raíces históricas',
      tipo: 'recoleccion',
      vigencia: 'en_retroceso',
      detalle:
        'En la sierra de Stara Planina (sudeste de Serbia) se documentaron 136 taxones de plantas medicinales vasculares y un líquen de 53 familias mediante entrevistas a 51 habitantes de la región. Lamiaceae (19 taxones), Rosaceae (18) y Asteraceae (17) concentran mayor diversidad. Los usos se analizaron con frecuencia de cita, valor de uso (UV) y factor de consenso informante (ICF). La transmisión oral y el conocimiento local se reconocen como frágiles ante el éxodo rural y el reemplazo por medicamentos industriales.',
      fuentes: [
        { label: 'Jarić et al. (2024) — Ethnobotanical research into medicinal plants in Mt Stara Planina, Serbia, J Ethnobiol Ethnomed', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10782642/' },
      ],
    },
  ],
  egeo_esclerofilo: [
    {
      practica: 'Cultivo familiar de lentisco para mástique',
      periodo: 'Vigente y transmitido entre generaciones; inscrito por UNESCO en 2014',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'En el sur de Quíos, familias podan y fertilizan lentiscos, limpian y nivelan el suelo y practican incisiones estivales para obtener resina. El piso claro permite recoger gotas sin mezclarlas con tierra y cada etapa reparte tareas y conocimiento dentro del hogar. La producción depende de árboles vivos y de cuidados repetidos, no de extraerlos una sola vez.',
      fuentes: [
        { label: 'UNESCO Intangible Cultural Heritage — Know-how of cultivating mastic on Chios', url: 'https://ich.unesco.org/en/RL/know-how-of-cultivating-mastic-on-the-island-of-chios-00993' },
      ],
    },
    {
      practica: 'Recolección de hierbas silvestres comestibles (chórta) en la isla de Karpathos',
      periodo: 'Documentado en primavera de 2023 en la comunidad de Olimpos (norte de Karpathos)',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'En Olimpos, comunidad matrifocal del norte de Karpathos (Dodecaneso, Grecia), 42 entrevistas semiestructuradas documentaron 69 taxones de hierbas silvestres comestibles con usos culinarios. La mitad tienen sabor amargo (principalmente Asteraceae y Brassicaceae), y el 70 % de las más citadas son amargas; casi todas se consumen cocidas. Uno de cada cuatro fitónimos folk de Olimpos no coincide con los del resto de Grecia, rasgo que pudo originarse en la cultura dórica local. Casi la mitad de los taxones de Olimpos no se superpone con los de Creta central, revelando especificidad cultural local a pesar de la proximidad geográfica.',
      fuentes: [
        { label: 'Pieroni, Sulaiman, Prakofjewa, Haq et al. (2024) — Isolated Mediterranean foraging: wild greens in the matrifocal community of Olympos, Karpathos Island, J Ethnobiol Ethnomed', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11558844/' },
      ],
    },
  ],
  creta_mediterranea: [
    {
      practica: 'Manejo temprano de olivos integrado con ovicaprinos',
      periodo: 'Desde el Neolítico Final y durante la Edad del Bronce; evidencia arqueobiológica',
      tipo: 'cultivo',
      vigencia: 'historica',
      detalle:
        'La evidencia de Creta oriental indica manejo de olivos a gran escala desde el Neolítico Final. Los restos botánicos y faunísticos muestran una economía donde olivar, cultivos intensivos y pastoreo extensivo de ovejas y cabras se relacionaban. Se registra como sistema histórico porque la fuente reconstruye usos prehistóricos y no demuestra continuidad predial directa hasta hoy.',
      fuentes: [
        { label: 'Livarda y otros (2021) — Mediterranean polyculture revisited: olive, grape and subsistence strategies at Palaikastro, East Crete, between the Late Neolithic and Late Bronze Age, Journal of Anthropological Archaeology 61 (copia abierta en el Dipòsit Digital de la UB)', url: 'https://diposit.ub.edu/items/4696aff1-05d2-431e-bc51-0eca13562ad8' },
      ],
    },
    {
      practica: 'Recolección de hierbas silvestres amargas (chórta) en la meseta de Lasithi (Creta oriental)',
      periodo: 'Práctica documentada en campo; meseta con continuidad genética hipotética desde el período minoico',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'En la meseta de Lasithi (Creta oriental), 31 participantes nombraron 59 taxones folk de hierbas silvestres comestibles con preparaciones culinarias; predominan las de sabor amargo. Estudios genéticos previos habían identificado patrones genéticos peculiares en la población local, con la hipótesis de que la civilización minoica se refugió en esta meseta antes de desaparecer. El estudio registró el índice de citación de cada taxon y aplicó regresión logística para relacionar la clasificación sensorial (amargo, ácido, astringente) con los métodos de cocción. La meseta de Lasithi es uno de los pocos refugios donde la tradición de recolección de hierbas sigue activa en Creta.',
      fuentes: [
        { label: 'Alrhmoun, Sulaiman, Krigas, Pieroni, Sõukand et al. (2024) — Is Boiling Bitter Greens a Legacy of Ancient Crete? Contemporary Foraging in the Minoan Refugium of the Lasithi Plateau, Foods', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11593907/' },
      ],
    },
  ],
  chipre_troodos: [
    {
      practica: 'Terrazas vitícolas de piedra seca con canaletas de lluvia',
      periodo: 'Expansión de fines del siglo XIX y comienzos del XX; abandono mayoritario desde la década de 1950',
      tipo: 'suelo',
      vigencia: 'en_retroceso',
      detalle:
        'En los Wine Villages de Troodos, muros calizos sostienen suelos de vid sobre pendientes y reducen erosión y viento. Canaletas de tierra recogen y conducen lluvia entre bancales donde no hay riego permanente. La caída de la viticultura dejó muchas terrazas sin uso, aunque el patrón todavía estructura el paisaje.',
      fuentes: [
        { label: 'UNESCO World Heritage Centre — Wine Village Terraces, Cyprus', url: 'https://whc.unesco.org/document/5301' },
      ],
    },
    {
      practica: 'Farmacia vegetal popular en el recetario de Juan el Médico (Chipre, siglo XIII)',
      periodo: 'Finales del siglo XIII; fuente principal: Terapéutica de Juan el Médico',
      tipo: 'recoleccion',
      vigencia: 'historica',
      detalle:
        'El Terapéutica de Juan el Médico (siglo XIII, Chipre) documenta el uso popular de plantas, minerales y materiales quemados en fórmulas farmacéuticas de la isla. Un equipo multidisciplinar identificó los ingredientes mediante comparación con De Materia Medica de Dioscórides y con los minerales disponibles en Chipre, y reconstruyó experimentos con sustancias quemadas. Los resultados muestran que al menos algunas de las recetas tenían valor medicinal práctico. El análisis revela una tradición farmacéutica popular activa en la isla en el período bizantino tardío, independiente de la medicina académica y basándose en recursos vegetales y minerales locales.',
      fuentes: [
        { label: 'Scott, Lazarou, Allkin, Nesbitt (2026) — The use of minerals, plants and burnt materials in ancient medicine: Approaches to working recipes in John the Physician’s Therapeutics from late 13th century Cyprus, Proc Geologists’ Assoc', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13005745/' },
      ],
    },
  ],
  balcanes_mixto: [
    {
      practica: 'Aprovechamiento múltiple de robledales para leña, forraje y frutos',
      periodo: 'Neolítico temprano a tardío, 6500–4900 a. C. calibrados',
      tipo: 'recoleccion',
      vigencia: 'historica',
      detalle:
        'El análisis antracológico de 18 yacimientos neolíticos entre la llanura del bajo Danubio y la costa egea muestra que la vegetación buscada eran los robledales caducifolios mixtos termófilos, con un sotobosque rico en árboles, arbustos y hierbas que dan frutos y necesitan luz: de ahí salían la leña, el pasto forestal, el forraje y los frutos recolectados. Los datos indican estabilidad y sostenibilidad en la obtención de leña durante todo el período considerado, y sugieren que el uso del territorio favorecía ese sotobosque. El artículo es de acceso pago: esta entrada se apoya en su resumen público, que sostiene lo anterior.',
      fuentes: [
        { label: 'Marinova y Ntinou (2018) — Neolithic woodland management and land-use in south-eastern Europe: The anthracological evidence from Northern Greece and Bulgaria, Quaternary International 496 (resumen público; el texto completo es de pago)', url: 'https://doi.org/10.1016/j.quaint.2017.04.004' },
      ],
    },
    {
      practica: 'Uso tradicional de tomillos silvestres (Thymus spp.) en medicina y gastronomía balcánica',
      periodo: 'Documentado entre 1900 y 2022 en doce países balcánicos',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'Una revisión sistemática de literatura etnobotánica y etnofarmacológica entre 1900 y 2022 cubrió Albania, Bosnia y Herzegovina, Bulgaria, Croacia, Grecia, Kosovo, Montenegro, Macedonia del Norte, Rumanía, Serbia, Eslovenia y la parte europea de Turquía. Se documentaron 553 registros de uso de especies de Thymus: el tratamiento de afecciones respiratorias y gastrointestinales fue el más frecuente, seguido de usos culinarios (especias, infusiones, bebidas y conservantes). La consistencia de los usos en todos los países balcánicos refuerza la relevancia farmacológica transcultural de los tomillos. El trabajo identifica además importantes inconsistencias taxonómicas en la literatura (uso frecuente de T. serpyllum y T. vulgaris para espécies distintas), lo que dificulta la comparación de registros entre países.',
      fuentes: [
        { label: 'Aneva, Markovic, Malovec, Naychov et al. (2026) — Traditional Uses of Thymus Species in the Balkans: Ethnopharmacology, Food, and Cultural Heritage, Life (Basel)', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13028209/' },
      ],
    },
  ],

  // ── Baltico y Escandinavia ────────────────────────────────────────────────────
  baltico_morrena: [
    {
      practica: 'Praderas arboladas mantenidas por siega y pastoreo',
      periodo: 'Paisajes semejantes desde hace 7.000–8.000 años; mantenimiento agrícola regular documentado posteriormente',
      tipo: 'ganaderia',
      vigencia: 'en_retroceso',
      detalle:
        'En Estonia, la siega regular y el pastoreo ligero mantienen praderas con árboles dispersos y una flora extremadamente diversa. El sistema produce heno, forraje, leña, frutos y otros recursos sin cerrar completamente el dosel. Al cesar el corte, el bosque recoloniza rápidamente, por lo que su continuidad depende de trabajo anual.',
      fuentes: [
        { label: 'UNESCO World Heritage Centre — Estonian wooded meadows', url: 'https://whc.unesco.org/en/tentativelists/1854/' },
      ],
    },
    {
      practica: 'Recolección de plantas medicinales silvestres en el sureste de Estonia',
      periodo: 'Siglos XIX-XX (1888-1996)',
      tipo: 'recoleccion',
      vigencia: 'en_retroceso',
      detalle:
        '119 taxones de plantas medicinales documentados en las parroquias de Setomaa, Räpina y Vastseliina a partir de archivos HERBA 1888-1996; Pinus sylvestris, Matricaria discoidea y Valeriana officinalis resultaron los más citados. El conocimiento se transmitía en comunidades rurales del sureste de Estonia; la ocupación soviética aceleró el declive del uso de especies locales a medida que los medicamentos industriales los desplazaron.',
      fuentes: [
        { label: 'Sõukand et al. (2022) — Medicinal Plant Use in Setomaa, Räpina and Vastseliina, Estonia, Plants 11(20): 2698', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9611039/' },
      ],
    },
  ],
  sarmatico_boreonemoral: [
    {
      practica: 'Roza y quema con centeno y barbecho forestal',
      periodo: 'Integral al poblamiento de Savo del Norte desde al menos el siglo XV; residual después de la Segunda Guerra Mundial',
      tipo: 'fuego',
      vigencia: 'en_retroceso',
      detalle:
        'En Finlandia oriental se talaban y quemaban parcelas de coníferas para sembrar centeno sobre la ceniza. Tras pocas cosechas, el sitio quedaba en barbecho forestal prolongado y el cultivo se desplazaba, por lo que el sistema dependía de mucha superficie y baja frecuencia. Hoy sobrevive principalmente como práctica demostrativa y patrimonio vivo en pocos establecimientos.',
      fuentes: [
        { label: 'Metsähallitus — Management plan for Telkkämäki slash-and-burn heritage farm', url: 'https://julkaisut.metsa.fi/assets/pdf/lp/Asarja/a170-2.pdf' },
      ],
    },
    {
      practica: 'Bartnichestvo: apicultura en árboles vivos del bosque de Białowieża',
      periodo: 'Siglos XVI-XVIII',
      tipo: 'recoleccion',
      vigencia: 'historica',
      detalle:
        'Los bartnicy tallaban colmenas en troncos de pino vivos a siete metros de altura promedio, protegiendo las colonias de osos y martas. El sistema fue documentado en el bosque de Białowieża con 936 colmenas en 1792 y estaba organizado en un estamento hereditario con derechos exclusivos reconocidos legalmente. El análisis dendrológico identificó colmenas en pinos vivos de más de 150 años de edad.',
      fuentes: [
        { label: 'Samojlik, Fedotova, Niechoda (2019) — Culturally modified trees in Białowieża Forest, PLoS ONE', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6343906/' },
      ],
    },
  ],
  costa_conifera_escandinava: [
    {
      practica: 'Protección de eideres y recolección de plumón',
      periodo: 'Parte de un sistema pesquero-agrícola sostenido durante 1.500 años; en retroceso',
      tipo: 'recoleccion',
      vigencia: 'en_retroceso',
      detalle:
        'En el archipiélago de Vega, familias construyen refugios y nidos, protegen a las eideres durante la cría y recolectan plumón una vez que las aves se retiran. La relación aporta un material valioso sin matar al animal y articula pesca, pequeña agricultura y trabajo estacional. UNESCO destaca especialmente el papel histórico de las mujeres en la continuidad del sistema.',
      fuentes: [
        { label: 'UNESCO World Heritage Centre — Vegaøyan, The Vega Archipelago', url: 'https://whc.unesco.org/en/list/1143/' },
      ],
    },
    {
      practica: 'Recolección de rizomas de helecho (moldfôr) como forraje de emergencia en el norte de Noruega',
      periodo: 'Documentado históricamente; práctica residual en el norte hasta los años 1940–1950',
      tipo: 'recoleccion',
      vigencia: 'en_retroceso',
      detalle:
        'El núcleo de la tradición noruega de recolección de rizomas de helecho (moldfôr) se ubica en los condados de Nordland y Troms, donde los inviernos más prolongados producían recurrente escasez de forraje en primavera temprana. Más de 200 registros individuales documentan la práctica. Las especies preferidas fueron Matteuccia struthiopteris y Dryopteris filix-mas; Athyrium filix-femina era evitada por considerarse tóxica. Los rizomas se recogian en otoño tardío y primavera temprana; la tradición se extendía a Finnmark y fue adoptada también por minorías finesas y sámi. Localmente continuó hasta los años 1940–1950.',
      fuentes: [
        { label: 'Alm (2016) — Fern rhizomes as fodder in Norway, J Ethnobiol Ethnomed', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5013593/' },
      ],
    },
  ],
  abedular_montano_escandinavo: [
    {
      practica: 'Migración anual sámi con rebaños de renos',
      periodo: 'Ciclo anual plenamente establecido en los siglos XVI y XVII; vigente',
      tipo: 'ganaderia',
      vigencia: 'en_uso',
      detalle:
        'Las comunidades sámi desplazan rebaños entre bosques invernales y pasturas montanas de verano siguiendo nieve, líquenes y alivio de insectos. La ruta reparte la presión sobre ambientes que no ofrecen alimento equivalente todo el año. UNESCO sitúa la consolidación completa del ciclo anual migratorio en los siglos XVI y XVII.',
      fuentes: [
        { label: 'UNESCO World Heritage Centre — Laponian Area', url: 'https://whc.unesco.org/en/list/774' },
      ],
    },
    {
      practica: 'Recolección y conserva de camemoro en el norte de Suecia',
      periodo: 'Siglos XVII-XX',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'El camemoro (Rubus chamaemorus), llamado lapplands guld (oro de Laponia), era la tercera baya silvestre más importante en Suecia; se almacenaba en cajas de corteza de abedul y luego en barriles. La baya proporcionaba vitamina C en regiones sin acceso a cítricos y constituía una fuente de ingresos lateral para campesinos del norte. La práctica se integraba en la economía campesina escandinava junto con la caza, la pesca y el pastoreo.',
      fuentes: [
        { label: 'Svanberg et al. (2025) — Rubus chamaemorus in Swedish gastronomy and economy, J Ethnobiol Ethnomed', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12859927/' },
      ],
    },
  ],
  islandia_abedular: [
    {
      practica: 'Pradera húmeda de heno para sostener ganado en invierno',
      periodo: 'Desarrollada durante el período medieval; evidencia paleoecológica',
      tipo: 'ganaderia',
      vigencia: 'historica',
      detalle:
        'En Helgadalur, el registro paleoecológico muestra que la gestión medieval se concentró en desarrollar una pradera de heno. El corte y secado del pasto húmedo convertía el breve crecimiento estival en forraje almacenable para el invierno. La fuente advierte que algunos indicadores también podrían reflejar pastoreo estacional o de baja densidad, por lo que la función no se presenta como exclusiva.',
      fuentes: [
        { label: 'Riddell et al. (2022), Vegetation History and Archaeobotany — Land-use histories of two Icelandic farms', url: 'https://steinunn.hi.is/files/2022-09/Rid_2021.pdf' },
      ],
    },
    {
      practica: 'Uso de plantas en la era vikinga inferido por triangulación de evidencias',
      periodo: 'Período vikingo (siglos VIII-XI); inferencia a partir de datos etnobótanicos, arqueológicos y lingüísticos',
      tipo: 'recoleccion',
      vigencia: 'historica',
      detalle:
        'En los países nórdicos, los registros sistemáticos de uso de plantas no comienzan antes del siglo XVIII, lo que dificulta reconstruir el conocimiento vegetal de la era vikinga. Un estudio propone un método de triangulación que combina inferencias filogenetícas sobre datos etnobótanicos con evidencia arqueobótanica e histórico-lingüística. Los resultados sugieren continuidades en el uso de ciertas plantas, pero también la fragilidad de deducir prácticas antiguas solo a partir de registros tardíos.',
      fuentes: [
        { label: 'Sõukand et al. (2021) — Historical, archaeological and linguistic evidence test the phylogenetic inference of Viking-Age plant use, Philos Trans R Soc Lond B', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8126462/' },
      ],
    },
  ],
  boreal_nordico_turberas: [
    {
      practica: 'Siega de heno en turberas para la alimentación invernal',
      periodo: 'Desde comienzos de la Edad Media; abandono general durante el siglo XX',
      tipo: 'ganaderia',
      vigencia: 'historica',
      detalle:
        'En el norte de Suecia se segaban prácticamente todas las turberas aptas para obtener heno destinado al ganado durante el invierno. Como la siega reduce la biomasa, era común cortar cada dos años, y muchos productores inundaban artificialmente la turbera para imitar la productividad de las praderas litorales que se inundan solas. Hoy todo el heno se produce en campos fertilizados y las turberas pasaron a clasificarse como tierra improductiva.',
      fuentes: [
        { label: 'Norstedt, Maher Hasselquist y Laudon (2021) — From Haymaking to Wood Production: Past Use of Mires in Northern Sweden Affect Current Ecosystem Services and Function, Rural Landscapes 8(1): 2', url: 'https://www.diva-portal.org/smash/get/diva2%3A1528964/FULLTEXT01.pdf' },
      ],
    },
    {
      practica: 'Uso de plantas medicinales silvestres en la Carelia del Norte (Finlandia)',
      periodo: 'Documentado en entrevistas de los años 2010 (práctica con raíces históricas)',
      tipo: 'recoleccion',
      vigencia: 'en_retroceso',
      detalle:
        'En la Carelia del Norte finlandesa se documentaron 43 taxones de plantas medicinales de 25 familias en 67 entrevistas semiestructuradas con fineses locales y refugiados carelios de guerra; 31 taxones siguen en uso. Menos del 25 % de las especies históricamente utilizadas permanecen en práctica activa, lo que refleja el estado frágil del conocimiento. El desplazamiento forzado, la pérdida de tierras tradicionales y la adaptación a nuevos entornos tras la Segunda Guerra Mundial contribuyeron al declive, junto con el reemplazo por medicamentos industriales.',
      fuentes: [
        { label: 'Sõukand, Kuznetsova, Svanberg et al. (2025) — Medicinal Plant Use in North Karelia, Finland, in the 2010s, Plants', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11769276/' },
      ],
    },
  ],

  // ── Carpatos y las estepas del este ───────────────────────────────────────────
  carpatos_montano: [
    {
      practica: 'Praderas de heno seminaturales de Transilvania',
      periodo: 'Mantenidas durante aproximadamente mil años; vigentes pero amenazadas',
      tipo: 'ganaderia',
      vigencia: 'en_retroceso',
      detalle:
        'Comunidades rurales de Transilvania siegan praderas floridas para guardar forraje invernal y luego permiten pastoreo controlado. El corte tardío deja completar ciclos de floración y evita que arbustos y bosque cierren el ambiente. FAO destaca que estos paisajes sobrevivieron alrededor de mil años, pero enfrentan abandono e intensificación.',
      fuentes: [
        { label: 'Knowles, B. (2011) — Mountain Hay Meadows: the Romanian Context and the Effects of Policy on High Nature Value Farming, Pogány-havas Microregion Association (ficha de la Plataforma de Agricultura Familiar de la FAO)', url: 'https://www.fao.org/family-farming/detail/en/c/308472/' },
      ],
    },
    {
      practica: 'Medicina veterinaria etnobotánica de los huzules en los Cárpatos ucranianos',
      periodo: 'Siglos XIX-XX (vigente en zonas de montaña)',
      tipo: 'ganaderia',
      vigencia: 'en_retroceso',
      detalle:
        '476 entrevistas en la Bucovina montañosa documentaron 94 taxones vegetales usados para el tratamiento de animales domésticos; el ganado bovino era el objetivo terapéutico principal con el 70 % de los registros. El conocimiento persiste en zonas de montaña carpatiana como reservorio vivo gracias a la continuidad del pastoreo extensivo, mientras en las zonas bajas el acceso a la veterinaria convencional lo ha desplazado.',
      fuentes: [
        { label: 'Pieroni et al. (2021) — Ethnoveterinary knowledge in Eastern Europe, Front Vet Sci', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8551763/' },
      ],
    },
  ],
  estepa_pontica_chernozem: [
    {
      practica: 'Cortinas forestales contra viento y pérdida de humedad',
      periodo: 'Impulsadas institucionalmente desde 1891 tras una sequía y hambruna severas',
      tipo: 'suelo',
      vigencia: 'en_uso',
      detalle:
        'Filas de árboles se establecieron entre campos de la estepa para disminuir velocidad del viento, atrapar nieve y reducir erosión y evaporación. El diseño protege el chernozem y distribuye mejor la humedad sobre grandes superficies cerealistas. La comisión rusa de 1891 convirtió experiencias previas en un programa sistemático de protección forestal agrícola.',
      fuentes: [
        { label: 'FAO — Shelterbelts in the Russian steppe', url: 'https://www.fao.org/4/x5349e/x5349e02.htm' },
      ],
    },
    {
      practica: 'Apiterapia tradicional de los apicultores en el suroeste de Ucrania',
      periodo: 'Documentado en entrevistas de 2020 a 2024 (continuación de práctica histórica)',
      tipo: 'ganaderia',
      vigencia: 'en_uso',
      detalle:
        'Diecisiete apicultores del suroeste de Ucrania fueron entrevistados entre 2020 y 2024; el apicultor promedio tenía 55 años, 45 colmenas y 22 años de experiencia a tiempo parcial. Los productos principales son miel, polen, propóleo y jalea real. A diferencia de Italia, los apicultores ucranianos producen y utilizan tinturas de abeja muerta, tinturas de larva de polilla de la cera y homogenatos de cría de zánganos, productos sin equivalente en la tradición italiana. El turismo de apiterapia emerge como nueva rama económica, aunque la regulación estricta prohíbe el etiquetado terapéutico.',
      fuentes: [
        { label: 'Kalle, Stryamets, Svanberg et al. (2025) — Beekeepers as guardians of apitherapeutic knowledge in Estonia, SW Ukraine, and NE Italy, J Ethnobiol Ethnomed', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11895261/' },
      ],
    },
  ],
  estepa_forestal_este: [
    {
      practica: 'Forestación de barrancos, arenas y bordes agrícolas',
      periodo: 'Desde comienzos del siglo XX; con continuidad en redes protectoras actuales',
      tipo: 'suelo',
      vigencia: 'en_uso',
      detalle:
        'En la estepa forestal ucraniana se implantaron bosques y franjas protectoras alrededor de campos, barrancos y arenas móviles. La vegetación leñosa corta viento, estabiliza suelo y conecta manchas forestales dentro de una matriz agrícola. FAO sitúa la expansión institucional de este trabajo al comienzo del siglo XX.',
      fuentes: [
        { label: 'FAO — Forestry and protective afforestation in Ukraine', url: 'https://www.fao.org/4/y1842e/y1842e39.htm' },
      ],
    },
  ],
  crimea_submediterraneo: [
    {
      practica: 'Chora griega parcelada para viñedo',
      periodo: 'Siglos IV y III a.C.; paisaje arqueológico',
      tipo: 'cultivo',
      vigencia: 'historica',
      detalle:
        'Los colonos griegos dóricos de Chersonese dividieron la península en lotes regulares con muros, caminos y granjas. Muchas parcelas se organizaron para viñedo y combinaron producción rural con el abastecimiento de la ciudad. La ficha conserva esta práctica como evidencia histórica de planificación agraria, no como manejo vigente.',
      fuentes: [
        { label: 'UNESCO World Heritage Centre — Ancient City of Tauric Chersonese and its Chora', url: 'https://whc.unesco.org/en/list/1411' },
      ],
    },
  ],
  estepa_pontica_panonica: [
    {
      practica: 'Pastoreo extensivo de razas rústicas en la puszta',
      periodo: 'Más de dos milenios hasta la actualidad',
      tipo: 'ganaderia',
      vigencia: 'en_uso',
      detalle:
        'La sociedad pastoril de Hortobágy conduce razas ganaderas rústicas adaptadas al mosaico de pastizales alcalinos, estepas, praderas y humedales de la gran llanura húngara. El uso extensivo y estacional, hoy concentrado entre abril y octubre, conserva el carácter abierto del paisaje y evita sustituirlo por agricultura intensiva.',
      fuentes: [
        { label: 'UNESCO World Heritage Centre — Hortobágy National Park, the Puszta', url: 'https://whc.unesco.org/en/list/474/' },
      ],
    },
    {
      practica: 'Manejo agrosilvopastoril de larga duración en estepas y bosques-estepas del este de Europa',
      periodo: 'Desde tiempos prehistóricos; evidencia paleoecológica y arqueológica de un proceso de larga duración',
      tipo: 'ganaderia',
      vigencia: 'en_retroceso',
      detalle:
        'Una revisión de evidencias paleoecológicas, bioarqueológicas y geoarqueológicas documenta que los paisajes abiertos de bosque-estepa y de garriga en el este de Europa son el resultado de milenios de pastoreo y labranza. El ganado doméstico ha modelado la apertura del bosque y la diversidad vegetal desde la prehistoria. La desaparición de las prácticas tradicionales de pastoreo y agricultura se identifica como la principal amenaza para estos paisajes de herencia cultural y sus valores de biodiversidad.',
      fuentes: [
        { label: 'Nieto-Lugilde et al. (2025) — Plant–animal interactions in the long-term development of heritage landscapes in Europe, Philos Trans R Soc Lond B', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12079136/' },
      ],
    },
  ],

  // ── Caucaso y el Caspio ───────────────────────────────────────────────────────
  caucaso_mixto: [
    {
      practica: 'Trashumancia tushin de ovinos resistentes',
      periodo: 'Raza y sistema formados en los siglos XIII–XIV; todavía utilizados',
      tipo: 'ganaderia',
      vigencia: 'en_uso',
      detalle:
        'Los tushin de Georgia desarrollaron ovinos capaces de recorrer largas distancias entre pasturas de montaña y llanuras invernales. Los rebaños aprovechan estaciones complementarias y reducen la necesidad de encerrar o alimentar animales todo el año. La rusticidad de pezuñas y cuerpo forma parte del sistema tanto como las rutas y los calendarios.',
      fuentes: [
        { label: 'FAO — Sheep and goat breeds of Georgia: Tushin sheep', url: 'https://www.fao.org/4/ah759e/AH759E12.htm' },
      ],
    },
    {
      practica: 'Vinificación en qvevri enterrado bajo tierra',
      periodo: 'Más de 8.000 años; inscrita por UNESCO en 2013',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'La técnica georgiana consiste en fermentar y conservar vino dentro de grandes tinajas de arcilla cocida, enterradas hasta el cuello para mantener la temperatura estable. Las uvas —incluyendo pieles, semillas y tallos en la versión ámbar— fermentan sin temperatura ni levaduras agregadas. Cada qvevri se sella con cera de abeja después de la vendimia y se abre meses después. UNESCO inscribió el método en 2013 como Patrimonio Cultural Inmaterial de la Humanidad.',
      fuentes: [
        { label: 'UNESCO Patrimonio Cultural Inmaterial — Georgian traditional qvevri wine-making method (RL/00870, 2013)', url: 'https://ich.unesco.org/en/RL/georgian-traditional-qvevri-wine-making-method-00870' },
      ],
    },
  ],
  kura_semidesierto: [
    {
      practica: 'Trashumancia vertical khinalig por el Köç Yolu',
      periodo: 'Forma antigua de movilidad todavía vigente',
      tipo: 'ganaderia',
      vigencia: 'en_uso',
      detalle:
        'El pueblo khinalig mueve rebaños entre pasturas estivales de alta montaña y llanuras invernales del centro de Azerbaiyán. La ruta de unos doscientos kilómetros enlaza campamentos, pozos, abrevaderos y lugares de descanso mediante conocimiento transmitido. La movilidad vertical ajusta carga animal y agua a estaciones muy contrastantes.',
      fuentes: [
        { label: 'UNESCO World Heritage Centre — Khinalig People and Köç Yolu Transhumance Route', url: 'https://whc.unesco.org/en/list/1696' },
      ],
    },
  ],
  euxino_colquico: [
    {
      practica: 'Cultivo de mijo resistente a inundaciones en montículos habitados',
      periodo: 'Siglo XVIII a. C.; ocupación del montículo desde el siglo XX a. C.',
      tipo: 'cultivo',
      vigencia: 'historica',
      detalle:
        'En Tabakoni, en las tierras bajas de Colchis occidental, el registro arqueológico recuperó mijo cultivado (Panicum miliaceum) y hojas de hoz dentro de un asentamiento levantado sucesivamente con rellenos y nivelaciones sobre suelos aluviales anegados. La acumulación de granos de mijo, del siglo XVIII a. C., es uno de los registros más antiguos de mijo cultivado en la región. Los autores asocian la aparición de un paisaje pantanoso abierto con cultivos que incluirían al mijo, resistente a las inundaciones, y explican que el ambiente anegado exigía una base sólida y elevar el terreno para poder habitarlo. La evidencia prueba esa combinación en Tabakoni y sitios comparables de Colchis; no autoriza a atribuirla a toda la ecorregión ni a una población cuyo nombre la fuente no establece.',
      fuentes: [
        { label: 'Mörtz y otros (2026) — Dating Tabakoni: the chronology of a Bronze Age settlement mound in Colchis, Antiquity 100(409): 56-74 (acceso abierto)', url: 'https://www.cambridge.org/core/journals/antiquity/article/dating-tabakoni-the-chronology-of-a-bronze-age-settlement-mound-in-colchis/3B9DDCD0C7D931EF4D2BA7EF88F423EA' },
      ],
    },
    {
      practica: 'Recolección de plantas medicinales silvestres en Taşköprü (Kastamonu, Turquía)',
      periodo: 'Documentado en campo entre mayo de 2016 y julio de 2018',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'En el distrito de Taşköprü de Kastamonu, en el norte de Anatolia (costa del mar Negro), se documentaron 101 taxones de plantas de 31 familias usados en medicina popular; 89 silvestres y 12 cultivados. Se registraron 499 usos medicinales. Los taxa con mayor índice de importancia cultural fueron Pinus nigra subsp. pallasiana (CI 0,78), P. sylvestris var. hamata (0,75) y Plantago lanceolata/major (0,58). Las familias más representadas: Asteraceae, Rosaceae y Pinaceae. La decocción fue la preparación más frecuente (38,4 %). Se documentaron 20 taxones nuevos como plantas medicinales y 303 usos terapéuticos nuevos.',
      fuentes: [
        { label: 'Senkardes, Dogan et al. (2022) — An Ethnobotanical study of medicinal plants in Taşköprü (Kastamonu–Turkey), Front Pharmacol', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9630845/' },
      ],
    },
  ],

  // ── Anatolia y el Levante ─────────────────────────────────────────────────────
  mediterraneo_oriental_conifera: [
    {
      practica: 'Terrazas de Battir con riego rotativo por manantiales',
      periodo: 'Continuidad documentada durante al menos un milenio; vigente',
      tipo: 'agua',
      vigencia: 'en_uso',
      detalle:
        'En Battir, muros secos forman terrazas irrigadas para hortalizas y terrazas secas para olivos y vides. Manantiales alimentan canales y estanques, y las familias distribuyen el agua mediante turnos temporales heredados. El mantenimiento colectivo de muros y conducciones conserva suelo fértil y permite cultivar una ladera abrupta.',
      fuentes: [
        { label: 'UNESCO World Heritage Centre — Palestine: Land of Olives and Vines, Battir', url: 'https://whc.unesco.org/en/list/1492' },
      ],
    },
    {
      practica: 'Medicina herbal tradicional en la Reserva de Biosfera del Shouf (Líbano)',
      periodo: 'Documentado en entrevistas de 2019–2022; transmisión ancestral de generación en generación',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'En la Reserva de Biosfera del Shouf, en las montañas del Líbano, 133 informantes de 22 aldeas documentaron 184 especies vegetales medicinales de 57 familias. Asteraceae (31 taxones), Lamiaceae (14) y Rosaceae (14) son las familias más representadas. La decoción es el método de preparación predominante (45 %) y las enfermedades gastrointestinales la categoría más tratada. La principal fuente de transmisión del conocimiento es ancestral, lo que sugiere una tradición oral continua a pesar de las transformaciones recientes del paisaje forestal.',
      fuentes: [
        { label: 'Saleh et al. (2023) — Ethnobotanical survey of medicinal wild plants in the Shouf Biosphere Reserve, Lebanon, J Ethnobiol Ethnomed', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9791969/' },
      ],
    },
  ],
  tauro_conifera_montana: [
    {
      practica: 'Trashumancia caprina y ovina hacia yaylas',
      periodo: 'Sistema tradicional todavía común al momento de la documentación de FAO',
      tipo: 'ganaderia',
      vigencia: 'en_uso',
      detalle:
        'En las montañas mediterráneas de Turquía, rebaños dejan las tierras bajas cálidas y secas al final de la primavera y suben a pasturas frescas. Permanecen cuatro o cinco meses en los yaylas y regresan en otoño según clima y forraje. La movilidad reduce presión estival sobre ambientes bajos y usa un recurso montano breve.',
      fuentes: [
        { label: 'FAO — Sheep and goats in Turkey', url: 'https://www.fao.org/4/ah224e/AH224E03.htm' },
      ],
    },
    {
      practica: 'Uso etnobótanico de plantas medicinales y alimentarias en Afyonkarahisar',
      periodo: 'Documentado en entrevistas de campo a informantes de la región; práctica con raíces históricas',
      tipo: 'recoleccion',
      vigencia: 'en_retroceso',
      detalle:
        'En Afyonkarahisar, situada en la intersección de las regiones fitogeográficas mediterránea, irano-turaniana y eurosiberiana, se documentaron 130 taxones de plantas de 39 familias a partir de 46 informantes de 31 localidades. Los usos registrados son 178: medicinales (84), alimentarios (68), forraje (16) y uso doméstico (3). La migración juvenil hacia las ciudades acelera la pérdida del conocimiento tradicional.',
      fuentes: [
        { label: 'Arı & Temel (2015) — Ethnobotanical survey of plants used in Afyonkarahisar-Turkey, J Ethnobiol Ethnomed', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4690277/' },
      ],
    },
  ],
  meseta_anatolia_estepa: [
    {
      practica: 'Rotación cereal-barbecho en secano',
      periodo: 'Práctica tradicional vigente al momento de la documentación de FAO',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'En el secano de Turquía central, una campaña de cereal alterna con un año sin cultivo. El barbecho permite preparar el suelo para la siguiente siembra y sus rastrojos y malezas son aprovechados por ovejas y cabras. La fuente documenta el sistema a gran escala, pero no demuestra que sea óptimo bajo las condiciones climáticas actuales.',
      fuentes: [
        { label: 'FAO — Sheep and goats in Turkey', url: 'https://www.fao.org/4/ah224e/AH224E03.htm' },
      ],
    },
    {
      practica: 'Plantas medicinales y alimentarias tradicionales de Kırşehir (Anatolia central)',
      periodo: 'Documentado en campo en la provincia de Kırşehir; práctica con continuidad histórica',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'En Kırşehir, en la región de Anatolia central, se relevaron 79 taxones vegetales de 33 familias con usos en medicina popular: 67 silvestres y 12 cultivados. Los más representados son Asteraceae, Lamiaceae y Rosaceae. Los 77 taxones con usos etnobótanicos registrados se dividen en medicina popular (45), alimentación (46) y otros propósitos (34), con superposición entre categorías. El estudio confirma que las plantas siguen siendo utilizadas de forma tradicional en la región.',
      fuentes: [
        { label: 'Emre et al. (2024) — An Ethnobotanical Study in Kırşehir, Türkiye, Plants', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11511375/' },
      ],
    },
  ],
  anatolia_oriental_montana: [
    {
      practica: 'Huertas irrigadas de Hevsel junto al Tigris',
      periodo: 'Abastecen a Diyarbakır desde hace siglos; todavía productivas',
      tipo: 'agua',
      vigencia: 'en_uso',
      detalle:
        'Las huertas de Hevsel ocupan la franja fértil entre las murallas de Diyarbakır y el río Tigris. Canales y manantiales sostienen hortalizas, frutales y otros alimentos próximos a la ciudad, además de articular drenaje y biodiversidad ribereña. UNESCO las reconoce como parte continua del paisaje cultural urbano y no como un parque ornamental.',
      fuentes: [
        { label: 'UNESCO World Heritage Centre — Diyarbakır Fortress and Hevsel Gardens Cultural Landscape', url: 'https://whc.unesco.org/fr/list/1488' },
      ],
    },
  ],
  zagros_estepa_forestal: [
    {
      practica: 'Viñedo de Jowzan con conducción rastrera y qanat',
      periodo: 'Durante al menos 800 años; vigente',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'En Jowzan, las vides se conducen próximas al suelo y reciben riegos espaciados desde una red de qanats. Las familias ajustan el calendario mediante observación de hojas y estación, mientras el ganado consume malezas y restos de poda y devuelve estiércol. La integración limita insumos externos y mantiene un cultivo perenne bajo condiciones secas y frías.',
      fuentes: [
        { label: 'FAO GIAHS — Jowzan Valley Grape Production System, Iran', url: 'https://www.fao.org/giahs/giahs-around-the-world/iran-grape-production-system/en' },
      ],
    },
    {
      practica: 'Plantas medicinales de comunidades rurales del sur de la provincia de Fars (Irán)',
      periodo: 'Documentado en entrevistas de campo entre 2020 y 2022; práctica con continuidad histórica',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'En 27 comunidades del sur de la provincia de Fars, Irán, 200 informantes de tres grupos étnicos documentaron 171 especies de plantas medicinales de 53 familias. Lamiaceae y Fabaceae son las familias más representadas. El estudio registró 70 nuevas aplicaciones medicinales no documentadas previamente en la región. La administración oral es la vía más común y las enfermedades gastrointestinales presentan el mayoríndice de consenso entre informantes.',
      fuentes: [
        { label: 'Mottaghipisheh et al. (2025) — Medicinal plants used by local communities in southern Fars Province, Iran, Sci Rep', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11832781/' },
      ],
    },
  ],
  ponto_anatolia_norte: [
    {
      practica: 'Avellanar perenne adaptado a la franja húmeda del mar Negro',
      periodo: 'Producción documentada desde hace 2.300 años; exportación durante los últimos seis siglos; vigente',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'Los documentos revisados por investigadores turcos sitúan la producción de avellana en la costa del mar Negro, al norte de Anatolia, hace 2.300 años, y su exportación durante los últimos seis siglos; Giresun aparece como el primer lugar donde se puso en cultivo. Una revisión agronómica ubica la región vieja del cultivo en Ordu, Giresun, Trabzon, Rize y Artvin, describe esa franja del mar Negro oriental como especialmente apta por su ecología y señala que las labores tradicionales siguen siendo intensivas en mano de obra. Para diseñar un predio, el antecedente respalda un cultivo perenne adaptado a esa franja húmeda, pero no prueba por sí solo que cualquier manejo histórico del suelo sea sostenible.',
      fuentes: [
        { label: 'Bak, Karadeniz, Şenyurt y Celap (2018) — Ülkemiz Fındık Yetiştiriciliğinin Dünü ve Bugünü, Bahçe 47', url: 'https://dergipark.org.tr/en/pub/bahce/article/1809063' },
        { label: 'İslam (2018) — Hazelnut culture in Turkey, Akademik Ziraat Dergisi 7(2)', url: 'https://dergipark.org.tr/en/pub/azd/article/476665' },
      ],
    },
    {
      practica: 'Recolección y uso de plantas medicinales silvestres del Ponto',
      periodo: 'Saber tradicional vigente; documentado en Güce, Giresun, entre 2019 y 2020',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'El distrito de Güce, en la provincia de Giresun sobre la costa del mar Negro, conserva un conocimiento etnobotánico activo. El relevamiento identificó 128 taxa vasculares medicinales con sus modos de preparación, partes usadas y afecciones tratadas. Las plantas se recogen frescas o secas de bosques mixtos y zonas húmedas y se procesan como té, cataplasma, jugo o extracto; el saber se transmite oralmente entre mujeres mayores de la comunidad.',
      fuentes: [
        { label: 'Karakoöse (2022) — An ethnobotanical study of medicinal plants in Güce district, north-eastern Turkey, Plant Diversity 44(6): 487-503', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9751085/' },
      ],
    },
  ],

  // ── Europa central ──────────────────────────────────────────────────────────────
  templado_continental_europeo: [
    {
      practica: 'Red de estanques de peces para producción y amortiguación de crecidas',
      periodo: 'Siglos XV y XVI hasta la actualidad',
      tipo: 'agua',
      vigencia: 'en_uso',
      detalle:
        'Las comunidades de la cuenca de Třeboň mantienen una red de 460 estanques y lagos artificiales conectada con la llanura de inundación del Lužnice, hoy la mayor producción de pescado de agua dulce de Europa: unas 3.000 toneladas por año, 95% carpas. Los estudios confirmaron que esos estanques y los humedales del río son los que mitigan las crecidas, de modo que la infraestructura productiva funciona además como reducción del riesgo de inundación.',
      fuentes: [
        { label: 'UNESCO (2018, actualizado en 2023) — Addressing climate-related risks and economic development go hand in hand in Třeboň', url: 'https://www.unesco.org/en/articles/addressing-climate-related-risks-and-economic-development-go-hand-hand-trebon' },
      ],
    },
    {
      practica: 'Monte bajo (tala y rebrote) como fuente principal de leña en la llanura de Moravia',
      periodo: 'Siglos XIII-XIX',
      tipo: 'recoleccion',
      vigencia: 'historica',
      detalle:
        'El análisis de fuentes escritas a escala de parroquia muestra que la tala periódica y el aprovechamiento del rebrote de tocón fue el sistema dominante de producción de leña en la llanura de Moravia durante la Baja Edad Media; el monte bajo predominaba en las llanuras y aparecía también en zonas de mayor altitud. La gestión intensiva del bosque con ciclos cortos de corta fue la forma de manejo forestal más importante en los valles bajos de Europa Central en ese período.',
      fuentes: [
        { label: 'Szabó (2015) — Intensive woodland management in the Middle Ages: Moravia, J Hist Geogr', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5424077/' },
      ],
    },
  ],

  // ── Zona seca de Sri Lanka ────────────────────────────────────────────────────
  // El relevamiento de Indomalaya arranca acá y por una razón de la propia ficha:
  // su campo `suelos` ya decía que los reservorios antiguos de la zona seca son
  // "el antecedente de diseño más útil de la región". Esto es ese antecedente,
  // fechado. Las cuatro entradas salen del sitio SIPAM de la FAO, que es la
  // cascada de Palugaswewa, en el distrito de Anuradhapura: RESOLVE pone a
  // Palugaswewa, a Habarana y a Anuradhapura dentro del ECO_ID 301, que es esta
  // ficha.
  sri_lanka_zona_seca: [
    {
      practica: 'Cascada de tanques de aldea (ellanga gammana)',
      periodo: 'El primer gran reservorio que la fuente registra es Abayawewa, del siglo III a.C.; describe el sistema como evolucionado durante casi dos milenios y hoy en uso',
      tipo: 'agua',
      vigencia: 'en_uso',
      detalle:
        'Serie de tanques encadenados sobre la línea de drenaje natural de una microcuenca: cada uno se forma con un dique de tierra atravesado en el valle, junta la lluvia, y el excedente del que está más arriba desborda al de abajo. Los arrozales van en el fondo del valle debajo de cada tanque, una compuerta les suelta el agua, y el drenaje de esos arrozales entra al tanque siguiente. Lo que hace el encadenado no es almacenar más: es usar la misma agua varias veces en la bajada y repartir el riesgo, y la fuente le atribuye absorber la crecida almacenándola y amortiguar la sequía porque el ecosistema que rodea al tanque le reduce la pérdida. El calendario tiene dos temporadas de cultivo sobre un solo régimen de lluvia, maha la mayor y yala la menor.',
      fuentes: [
        { label: 'FAO SIPAM — The Cascaded Tank-Village System in the Dry Zone of Sri Lanka', url: 'https://www.fao.org/giahs/giahs-around-the-world/sri-lanka-cascaded-tank-village-system/en' },
      ],
    },
    {
      practica: 'Franjas de uso alrededor del tanque (kattakaduwa y las otras cinco)',
      periodo: 'Antigüedad no precisada por la fuente; registradas como los segmentos que sostienen el riego de un sistema hoy vigente',
      tipo: 'agua',
      vigencia: 'en_uso',
      detalle:
        'La fuente no le atribuye la sostenibilidad del riego al tanque sino a seis segmentos de uso del suelo asociados, y los nombra uno por uno: franja natural de árboles (gas gommana), prado de aguas arriba (perahana), lomo de tierra (potawetiya), interceptor de filtraciones (kattakaduwa), drenaje natural (kiul ela) y amortiguador del caserío (thisbambe). Los enumera y los traduce pero no explica el mecanismo de cada uno, así que lo que queda establecido es la figura y no el detalle: alrededor de cada tanque hay un anillo de superficie que no se cultiva y que la fuente cuenta como parte de la obra de riego, no como borde. Y no es superficie perdida: un estudio de la cascada de Palugaswewa encontró 226 especies de plantas sólo en el kattakaduwa, el terraplén del tanque y la franja arbolada, y del kattakaduwa salen plantas medicinales y material de junco y ratán.',
      fuentes: [
        { label: 'FAO SIPAM — The Cascaded Tank-Village System in the Dry Zone of Sri Lanka', url: 'https://www.fao.org/giahs/giahs-around-the-world/sri-lanka-cascaded-tank-village-system/en' },
      ],
    },
    {
      practica: 'Kurulu paluwa, parcela de atracción de aves',
      periodo: 'Fecha de origen no indicada por la fuente; registrada como parte del manejo vigente del sistema',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'El arrozal se protege del daño de aves y plagas dejando sin cosechar una porción chica de la parcela —el kurulu paluwa— para que las aves se concentren ahí, y recién si hace falta se agregan plantas o extractos vegetales como biopesticida. La decisión de diseño es al revés de la intuición y es la que vale: se le reserva superficie a la plaga en lugar de gastar en excluirla, y el control queda como segundo paso y no como primero. La fuente no publica qué fracción del lote se deja, así que la superficie hay que ajustarla midiendo el daño y no copiando un número.',
      fuentes: [
        { label: 'FAO SIPAM — The Cascaded Tank-Village System in the Dry Zone of Sri Lanka', url: 'https://www.fao.org/giahs/giahs-around-the-world/sri-lanka-cascaded-tank-village-system/en' },
      ],
    },
    {
      practica: 'Pastoreo de estación seca en el vaso del tanque y el rastrojo del arrozal',
      periodo: 'Antigüedad no precisada por la fuente; registrado como parte del sistema vigente',
      tipo: 'ganaderia',
      vigencia: 'en_uso',
      detalle:
        'La fuente registra que el lecho del tanque durante la estación seca, los matorrales y los arrozales fuera de temporada son la tierra de pastoreo del ganado vacuno y del búfalo. O sea que acá la superficie de pastoreo no es una superficie aparte del predio: es la misma que almacena el agua y la misma que produce el arroz, usadas cuando el agua se retiró y cuando el cultivo salió. Para dimensionar un rodeo eso cambia la cuenta de raíz, porque la oferta de pasto aparece cuando el tanque baja y desaparece cuando se llena, y no la fija la superficie del predio sino el ciclo del tanque.',
      fuentes: [
        { label: 'FAO SIPAM — The Cascaded Tank-Village System in the Dry Zone of Sri Lanka', url: 'https://www.fao.org/giahs/giahs-around-the-world/sri-lanka-cascaded-tank-village-system/en' },
      ],
    },
  ],

  // ── Cordillera de Luzón ───────────────────────────────────────────────────────
  // Las terrazas de Ifugao aparecen dos veces, en `luzon_bajo` y en `pinar_luzon`,
  // y no es un descuido: los cinco conjuntos que inscribió la UNESCO se reparten
  // entre dos ecorregiones de RESOLVE. Nagacadan (Kiangan) y Batad caen en el
  // ECO_ID 241, Luzon rain forests; Bangaan, Hungduan y Mayoyao caen en el 303,
  // Luzon tropical pine forests. El límite parte en dos al propio municipio de
  // Banaue: el pueblo da 241 y el mirador de arriba da 303. Como acequia resuelve
  // un punto y no una provincia, montar esto en una sola de las dos fichas dejaría
  // sin nada a la mitad de los predios que están literalmente sobre las terrazas.
  //
  // Donde NO están es en `luzon_montano`, que es donde la entrega las había
  // puesto. El ECO_ID 240 es la Sierra Madre y los montes de Zambales —RESOLVE lo
  // confirma en Palanan y en el monte Tapulao—, y no la Cordillera Central. Es el
  // cuarto error de escala país-contra-ecorregión de esta tanda de encargos, y el
  // primero que se resuelve adentro de una misma isla.
  //
  // Un aviso sobre el 241: el resumen de esa ficha dice "por debajo de unos 1.000
  // m", que es la prosa de WWF, pero el polígono de RESOLVE sube más que eso y
  // alcanza bancales que la FAO ubica entre 800 y 1.500 m. La altura va escrita en
  // el detalle para que el lector no tenga que resolver la contradicción solo.
  luzon_bajo: [
    {
      practica: 'Terrazas de arroz payo',
      periodo: 'La UNESCO fecha la técnica en 2.000 años y dice que se usó prácticamente sin cambios; en uso',
      tipo: 'agua',
      vigencia: 'en_uso',
      detalle:
        'Bancales de muro de piedra o de barro tallados siguiendo el contorno del cerro, que forman parcelas de arroz con lámina de agua a mayor altura y sobre pendientes más empinadas que la mayoría de las terrazas del mundo. El agua no sale del río del fondo ni se bombea: se cosecha en los bosques de las cumbres y baja por un sistema de riego hasta los bancales, así que el bosque de arriba es parte de la obra hidráulica y no un vecino. La FAO ubica el conjunto entre 800 y 1.500 m y lo describe como cinco componentes que se diseñan juntos: bosque de leña y bosque comunal, parcelas de roza, bancales, caserío, y los cuerpos de agua con su riego. De los cinco conjuntos inscritos, Nagacadan en Kiangan y Batad en Banaue caen dentro de este polígono.',
      fuentes: [
        { label: 'UNESCO World Heritage Centre — Rice Terraces of the Philippine Cordilleras', url: 'https://whc.unesco.org/en/list/722' },
        { label: 'FAO SIPAM — Ifugao Rice Terraces, Philippines', url: 'https://www.fao.org/giahs/giahs-around-the-world/philippines-ifugao-rice-terraces-system/en' },
      ],
    },
    {
      practica: 'Muyung y ala, bosque de leña de dueño y bosque comunal',
      periodo: 'Antigüedad no precisada por la fuente; la UNESCO pone el cambio en el manejo del bosque de cuenca entre los factores que vuelven vulnerable al conjunto',
      tipo: 'recoleccion',
      vigencia: 'en_retroceso',
      detalle:
        'El muyung es el bosque de leña de dueño conocido y el ala el bosque comunal, y los dos están en el borde de arriba, mirando a los bancales. La FAO le asigna a esa posición una función hidráulica explícita: por estar donde está, el bosque regula el impacto de la lluvia atrapando agua —dice que más que el bosque primario— y nutrientes del agua de lluvia, y los suelta despacio hacia los bancales de abajo. Reúne más de 264 especies de árboles, y la fuente dice que mantener esa diversidad depende de que el dueño regule la extracción y haga trabajo silvícola continuo: no es un bosque que se deja, es uno que se maneja.',
      fuentes: [
        { label: 'FAO SIPAM — Ifugao Rice Terraces, Philippines', url: 'https://www.fao.org/giahs/giahs-around-the-world/philippines-ifugao-rice-terraces-system/en' },
        { label: 'UNESCO World Heritage Centre — Rice Terraces of the Philippine Cordilleras', url: 'https://whc.unesco.org/en/list/722' },
      ],
    },
    {
      practica: 'Habal, parcelas de roza',
      periodo: 'Fecha de origen no indicada por la fuente; componente vigente del sistema',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'Las parcelas de roza habal son uno de los cinco componentes y llevan los cultivos básicos que no son el arroz. La FAO les asigna dos funciones que se leen como un seguro: aseguran el alimento de la familia en los meses de escasez y cuando la cosecha de los bancales falla, y dan forraje todo el año a los cerdos y las gallinas locales. Para el diseño eso significa que el bancal no es el sistema entero: la parcela de secano es la que sostiene el año malo y la que convierte el excedente en animal.',
      fuentes: [
        { label: 'FAO SIPAM — Ifugao Rice Terraces, Philippines', url: 'https://www.fao.org/giahs/giahs-around-the-world/philippines-ifugao-rice-terraces-system/en' },
      ],
    },
    {
      practica: 'Pinkol, inado y luhok: el bancal después de la cosecha',
      periodo: 'Antigüedad no precisada por la fuente; registrado como parte del ciclo anual vigente',
      tipo: 'suelo',
      vigencia: 'en_uso',
      detalle:
        'El arroz se cosecha una vez al año y el bancal no queda en descanso. La FAO describe que después de la cosecha se cultivan hortalizas en montículos orgánicos (pinkol) y en camas orgánicas planas (inado), y se crían peces en hoyos (luhok) excavados adentro de la misma terraza. Las tres son obras de suelo dentro del vaso que ya existe: el montículo y la cama levantan el drenaje y concentran materia orgánica sobre un fondo que estuvo inundado, y el hoyo guarda agua y peces cuando la lámina se va. Es la respuesta a la pregunta que se le aparece a cualquiera que diseña un arrozal en ladera: qué hace esa superficie los otros meses del año.',
      fuentes: [
        { label: 'FAO SIPAM — Ifugao Rice Terraces, Philippines', url: 'https://www.fao.org/giahs/giahs-around-the-world/philippines-ifugao-rice-terraces-system/en' },
      ],
    },
    {
      practica: 'La estación manda: el mar cuando está calmo, el bosque cuando no',
      periodo: 'Etnografía de 2002 a 2009 en el Parque Natural de la Sierra Madre del Norte, con campañas anuales de seguimiento hasta 2013',
      tipo: 'recoleccion',
      vigencia: 'en_retroceso',
      detalle:
        'Alrededor de 1.800 personas agta viven adentro del parque o en su borde, repartidas en unos 80 asentamientos, y la economía que el estudio describe se ordena por estación. Los grupos de la costa pescan con lanza en la seca, cuando el mar está quieto —las mujeres en las pozas sobre la plataforma de arrecife, los hombres en el agua honda de atrás—, y cuando el mar se pone bravo en la húmeda pasan a la caza de cerdo y venado y a vender ratán y nidos de salangana. Los grupos de río dependen del bosque todo el año y viven en el borde o adentro, casi siempre por debajo de los 500 metros: el río rinde mucho menos que el mar, así que lo que sostiene es la miel, la fruta, los ñames, el ratán y los nidos, y en las zonas altas todos mantienen parcelas chicas de roza con arroz de secano, raíces, maíz y verdura sobre tierra marginal, que rinden poco y funcionan como comida de escasez. La fuente registra la contracción —tala ilegal, expansión agrícola, caza y pesca insostenibles— y a la vez que el parque, en la práctica, no alteró el uso de los recursos.',
      fuentes: [
        { label: 'Human Ecology 42(5):769-778 (2014), vía PubMed Central — Limits to Indigenous Participation: The Agta and the Northern Sierra Madre Natural Park, the Philippines', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4194021/' },
      ],
    },
    {
      practica: 'Kaingin y pagbabakal: la roza que se hace entre varios',
      periodo: 'Barangay Daraitan, Tanay, Rizal; entrevistas a mayores remontado-dumagat publicadas en diciembre de 2018',
      tipo: 'fuego',
      vigencia: 'en_uso',
      detalle:
        'La roza es la de siempre —se corta la vegetación, se quema y la ceniza se incorpora al suelo antes de sembrar—, y lo que el trabajo agrega es quién la hace: la apertura se resuelve con trabajo intercambiado entre hogares, el pagbabakal, que los participantes también llaman bayanihan. El hogar que recibe ayuda devuelve jornadas cuando otro la necesita, y así las tareas pesadas se completan sin contratar a nadie; los mayores lo describen como una actividad que vale además por el encuentro. Van dos cosas más que no se pueden separar de la práctica. La primera es que la fuente dice que el kaingin es ilegal en Filipinas, que los dumagat de Daraitan lo saben y que siguen igual porque no tienen otra tierra de cultivo adentro de su dominio ancestral. La segunda es el costo que la propia fuente le cuenta —erosión y pérdida de fertilidad— y el reemplazo que propone, que es cultivo en callejones con las hojas de las plantas del callejón como abono: si alguien va a copiar algo de acá, eso es lo que conviene mirar antes que la quema.',
      fuentes: [
        { label: 'Journal of Education, Psychology and Humanities 1(2), Adventist University of the Philippines — Why the Remontado Dumagats of Daraitan, Tanay, Rizal Persist to Practice Kaingin', url: 'https://www.aup.edu.ph/urc/wp-content/uploads/2024/08/2-JEPH-December-2018_compressed.pdf' },
      ],
    },
  ],

  pinar_luzon: [
    {
      practica: 'Terrazas de arroz payo',
      periodo: 'La UNESCO fecha la técnica en 2.000 años y dice que se usó prácticamente sin cambios; en uso',
      tipo: 'agua',
      vigencia: 'en_uso',
      detalle:
        'Bancales de muro de piedra o de barro tallados siguiendo el contorno del cerro, que forman parcelas de arroz con lámina de agua a mayor altura y sobre pendientes más empinadas que la mayoría de las terrazas del mundo. El agua no sale del río del fondo ni se bombea: se cosecha en los bosques de las cumbres y baja por un sistema de riego hasta los bancales, así que el bosque de arriba es parte de la obra hidráulica y no un vecino. La FAO ubica el conjunto entre 800 y 1.500 m y lo describe como cinco componentes que se diseñan juntos: bosque de leña y bosque comunal, parcelas de roza, bancales, caserío, y los cuerpos de agua con su riego. De los cinco conjuntos inscritos, Bangaan en Banaue, Hungduan y Mayoyao caen dentro de este polígono.',
      fuentes: [
        { label: 'UNESCO World Heritage Centre — Rice Terraces of the Philippine Cordilleras', url: 'https://whc.unesco.org/en/list/722' },
        { label: 'FAO SIPAM — Ifugao Rice Terraces, Philippines', url: 'https://www.fao.org/giahs/giahs-around-the-world/philippines-ifugao-rice-terraces-system/en' },
      ],
    },
    {
      practica: 'Muyung y ala, bosque de leña de dueño y bosque comunal',
      periodo: 'Antigüedad no precisada por la fuente; la UNESCO pone el cambio en el manejo del bosque de cuenca entre los factores que vuelven vulnerable al conjunto',
      tipo: 'recoleccion',
      vigencia: 'en_retroceso',
      detalle:
        'El muyung es el bosque de leña de dueño conocido y el ala el bosque comunal, y los dos están en el borde de arriba, mirando a los bancales. La FAO le asigna a esa posición una función hidráulica explícita: por estar donde está, el bosque regula el impacto de la lluvia atrapando agua —dice que más que el bosque primario— y nutrientes del agua de lluvia, y los suelta despacio hacia los bancales de abajo. Reúne más de 264 especies de árboles, y la fuente dice que mantener esa diversidad depende de que el dueño regule la extracción y haga trabajo silvícola continuo: no es un bosque que se deja, es uno que se maneja.',
      fuentes: [
        { label: 'FAO SIPAM — Ifugao Rice Terraces, Philippines', url: 'https://www.fao.org/giahs/giahs-around-the-world/philippines-ifugao-rice-terraces-system/en' },
        { label: 'UNESCO World Heritage Centre — Rice Terraces of the Philippine Cordilleras', url: 'https://whc.unesco.org/en/list/722' },
      ],
    },
    {
      practica: 'Habal, parcelas de roza',
      periodo: 'Fecha de origen no indicada por la fuente; componente vigente del sistema',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'Las parcelas de roza habal son uno de los cinco componentes y llevan los cultivos básicos que no son el arroz. La FAO les asigna dos funciones que se leen como un seguro: aseguran el alimento de la familia en los meses de escasez y cuando la cosecha de los bancales falla, y dan forraje todo el año a los cerdos y las gallinas locales. Para el diseño eso significa que el bancal no es el sistema entero: la parcela de secano es la que sostiene el año malo y la que convierte el excedente en animal.',
      fuentes: [
        { label: 'FAO SIPAM — Ifugao Rice Terraces, Philippines', url: 'https://www.fao.org/giahs/giahs-around-the-world/philippines-ifugao-rice-terraces-system/en' },
      ],
    },
    {
      practica: 'Pinkol, inado y luhok: el bancal después de la cosecha',
      periodo: 'Antigüedad no precisada por la fuente; registrado como parte del ciclo anual vigente',
      tipo: 'suelo',
      vigencia: 'en_uso',
      detalle:
        'El arroz se cosecha una vez al año y el bancal no queda en descanso. La FAO describe que después de la cosecha se cultivan hortalizas en montículos orgánicos (pinkol) y en camas orgánicas planas (inado), y se crían peces en hoyos (luhok) excavados adentro de la misma terraza. Las tres son obras de suelo dentro del vaso que ya existe: el montículo y la cama levantan el drenaje y concentran materia orgánica sobre un fondo que estuvo inundado, y el hoyo guarda agua y peces cuando la lámina se va. Es la respuesta a la pregunta que se le aparece a cualquiera que diseña un arrozal en ladera: qué hace esa superficie los otros meses del año.',
      fuentes: [
        { label: 'FAO SIPAM — Ifugao Rice Terraces, Philippines', url: 'https://www.fao.org/giahs/giahs-around-the-world/philippines-ifugao-rice-terraces-system/en' },
      ],
    },
  ],

  // ── Bihar: la llanura gangética inferior ────────────────────────────────────
  // La entrega propuso `gangetica_superior` y el lugar dice Gaya y Nawada, que
  // es el sur de Bihar. RESOLVE devuelve 238 —Lower Gangetic Plains moist
  // deciduous forests— en los dos puntos, y el 238 es esta ficha. El 287, que es
  // la gangética superior, queda río arriba y sigue sin prácticas.
  gangetica_inferior: [
    {
      practica: 'Ahar y pyne, cosecha de escorrentía en serie',
      periodo: 'El Departamento de Recursos Hídricos de Bihar registra su existencia desde el período Maurya (327-297 a.C.) y su expansión entre 1100 y 1800; hoy deteriorado y con proyectos de restauración',
      tipo: 'agua',
      vigencia: 'en_retroceso',
      detalle:
        'El pyne es el canal y el ahar el vaso: el pyne arranca de un río, de un arroyo o del ahar de arriba, riega la superficie de la cabecera y drena por la cola al ahar siguiente, así que el sistema entero va en serie desde las cuencas altas hacia las bajas. La fuente lo define por lo que NO es: a diferencia de un azud, una presa o un canal, no retiene el río sino que le saca la escorrentía y riega en la vecindad inmediata de la estructura, y de paso recarga el agua subterránea de los alrededores y reparte el pico de crecida por los pynes en vez de concentrarlo. El detalle de diseño que vale copiar es el bund de tierra: donde el pyne sale directo del arroyo en pendiente suave, se construye un terraplén de tierra atravesado en el cauce aguas abajo de la toma para desviar el agua al canal, y cuando la crecida sube el terraplén se rompe y el pyne de abajo recibe más caudal. El bund está hecho para fallar, y es fallando como pasa el agua al eslabón siguiente. La fuente también publica la medida de lo que se perdió: el viejo distrito de Gaya, donde el sistema llegó más lejos, no necesitó prácticamente auxilio en la hambruna de 1866 ni en la de 1896-97, y hoy hay partes de Gaya clasificadas como propensas a la sequía. El potencial utilizable de estos sistemas es del orden del 40 % del potencial total de riego menor de superficie, y restaurarlos cuesta alrededor de un tercio de crear ese potencial con obra media o mayor.',
      fuentes: [
        { label: 'Departamento de Recursos Hídricos de Bihar — Traditional Irrigation Systems of Ahars-Pynes & Tanks in South-Central Bihar', url: 'https://betastate.bihar.gov.in/mwrd/DyPageView?PageTitleID=10120' },
      ],
    },
  ],

  // ── Sri Lanka: la zona húmeda baja ──────────────────────────────────────────
  // Las dos entradas vienen propuestas en fichas distintas y caen en la misma.
  // El huerto kandyano llegó como `sri_lanka_montano`, pero la fuente ubica el
  // sistema entre 400 y 650 m y RESOLVE da 274 —Sri Lanka lowland rain forests—
  // en Kandy, en Peradeniya y en Gampola. El 275, que es el montano de verdad,
  // arranca arriba de los mil metros y sigue sin prácticas.
  sri_lanka_humedo_bajo: [
    {
      practica: 'Huerto agroforestal doméstico del distrito de Matara',
      periodo: 'La fuente los trata como prácticas de larga data y publica el relevamiento en 2022',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'Asociación deliberada de árboles y arbustos multipropósito con cultivos anuales y perennes alrededor de la vivienda, que es la forma dominante de uso del suelo en el distrito. Lo que el estudio midió no es la estructura sino la base técnica de las decisiones de quien lo maneja, y ahí está el dato útil: la elección de especies y el cuidado sanitario de las plantas salieron moderados, pero la planificación y el emplazamiento, la preparación del terreno y las labores culturales salieron bajos. O sea que el huerto funciona por la especie elegida y no por el diseño del sitio, y que es justo en el diseño donde un relevamiento previo tiene algo que agregar. El tamaño del huerto, la escolaridad y la ocupación del hogar no correlacionaron con esa base técnica.',
      fuentes: [
        { label: 'Open Journal of Forestry 12(1) — Scientific Basis of Agroforestry Homegardens in Matara District, Sri Lanka: Present Status and Improvement Needs', url: 'https://www.scirp.org/journal/paperinformation?paperid=114469' },
      ],
    },
    {
      practica: 'Huerto-bosque kandyano (Kandyan homegarden)',
      periodo: 'La fuente lo describe como un sistema indígena de siglos, hoy la forma de uso del suelo dominante del distrito de Kandy',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'Sistema agroforestal de varios estratos sobre ladera y valle, con árboles y arbustos multipropósito en asociación estrecha con perennes, anuales y a veces animales en la misma parcela, al lado de la casa y por lo general cerca de una fuente de agua a cuya calidad el propio huerto aporta. La fuente lo ubica en la franja media del país —sobre todo el distrito de Kandy, y también Matale, Kegalle, Kurunegala y Ratnapura—, entre 400 y 650 m, con 2.000 a 2.500 mm de lluvia al año, 24 a 26 °C de día y humedad relativa de 65 a 80 % de día y 75 a 90 % de noche. Dos datos del contexto explican por qué el huerto importa tanto acá: el bosque natural del distrito quedó en menos del 17 % de la superficie y la densidad de población es de 704 habitantes por kilómetro cuadrado, con el té y el caucho ocupando las tierras altas y el arroz los valles. En ese mosaico la fuente le asigna al huerto el papel de categoría que une: produce alimento, frutas, verduras, especias, leña, forraje, madera y plantas medicinales todo el año con mano de obra familiar, y a la vez es el tejido por donde el paisaje cultivado conecta con el natural.',
      fuentes: [
        { label: 'CBD Technical Series 52 — Kandyan homegardens: A promising land management system in Sri Lanka', url: 'https://www.cbd.int/doc/publications/cbd-ts-52-en.pdf' },
      ],
    },
  ],

  // ── El valle del Brahmaputra ────────────────────────────────────────────────
  // Único id de los dieciocho que RESOLVE confirmó donde la entrega lo puso: el
  // valle da 222 y el 222 es esta ficha.
  valle_brahmaputra: [
    {
      practica: 'Arroz con peces en la parcela inundable',
      periodo: 'Piloto del Departamento de Pesca de Assam sobre 431 ha y 867 beneficiarios en los ciclos 2018-19, 2019-20 y 2020-21',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'Arroz y peces en la misma parcela anegada, con zanja o estanque adentro del lote para que el pez tenga refugio y circulación mientras el arroz cumple su ciclo. El mecanismo que la fuente le atribuye es de ida y vuelta: las excretas del pez le dan nutrientes al arroz, y el pez controla plagas comiendo huevos y larvas —nombra al barrenador del tallo— y algas y malezas que le competirían luz y nutrientes. Suma el amasado del fondo por los peces de hábito bentónico, que airea y mineraliza, y un macollaje mejor por la actividad del pez. Lo que el piloto reporta es 10 a 25 % más de rendimiento de arroz, un promedio de 7 toneladas por hectárea y año de arroz y cerca de 2 toneladas de pescado por hectárea y cosecha, con menos jornales de desmalezado. El tamaño del hueco también está publicado: Assam tiene unos 2,3 millones de hectáreas de arrozal estacionalmente inundado con potencial para esto, y el sistema aporta apenas el 5,43 % de la producción pesquera del estado. La fuente nombra el estado y los once distritos del piloto pero no los lista, así que la práctica queda fechada en Assam y no en un municipio.',
      fuentes: [
        { label: 'NITI Aayog — Best Practices: Climate Resilient Rice-Fish Farming in Assam', url: 'https://www.niti.gov.in/sites/default/files/2023-05/Best-Practices.pdf' },
      ],
    },
  ],

  // ── El delta del Ganges: los huertos flotantes ──────────────────────────────
  // La entrega los puso en `gangetica_inferior`. La propuesta SIPAM nombra tres
  // distritos y RESOLVE los parte: Gopalganj y Kotalipara dan 282 —Sundarbans
  // freshwater swamp forests, que es esta ficha— mientras Pirojpur, Nazirpur y
  // Barisal dan 323, Sundarbans mangroves, que todavía no tiene ficha. La
  // entrada entra por la parte de Gopalganj y lo dice.
  pantanos_sundarbans: [
    {
      practica: 'Dhap, el huerto flotante de jacinto de agua',
      periodo: 'La fuente le atribuye trescientos a cuatrocientos años de práctica; inscripto como sitio SIPAM de la FAO en 2011 y vigente',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'Donde el agua se queda meses y el suelo no se puede trabajar, la cama de cultivo se construye flotando: jacinto de agua y otros restos vegetales armados en una balsa sobre la que se siembran hortalizas y especias, sin suelo. La FAO lo ubica en los distritos centro-meridionales de Gopalganj, Pirojpur y Barisal, y lo describe como una respuesta que no pelea contra la inundación sino que la acompaña: en el monzón, de junio a agosto, van okra, pepino y calabazas trepadoras; pasado el monzón, espinaca, taro y especias. El cierre del ciclo es lo que lo vuelve interesante para cualquier predio con una zona que se inunda: en invierno la balsa se lleva a terreno alto, se desarma y se mezcla con la tierra como abono, y sobre esa cama desarmada se cultiva el invierno. La fuente dice que el nitrógeno, el fósforo y el potasio del jacinto son comparables a los del estiércol de vaca, y que el sistema no lleva riego ni casi fertilizante ni plaguicida. Las cifras que publica son estimaciones suyas y conviene leerlas como tales: diez veces la productividad de una superficie equivalente en tierra, un costo de producción 30 a 50 % menor, y entre el 60 y el 90 % de la gente de esas comunidades viviendo de esto. El antecedente histórico que anota es que antes del jacinto las balsas se hacían con otras acuáticas, que nombra como Tapapana, Dulalilata y Khudipana.',
      fuentes: [
        { label: 'FAO SIPAM — Floating Garden Agricultural Practices, Bangladesh', url: 'https://www.fao.org/giahs/around-the-world/detail/bangladesh-floating-gardens-system/' },
        { label: 'FAO — Floating Garden Agricultural Practices in Bangladesh, propuesta SIPAM 2011', url: 'https://openknowledge.fao.org/server/api/core/bitstreams/f50e9acd-5878-4594-a745-e7702add568f/content' },
      ],
    },
  ],

  // ── El delta del Irrawaddy ──────────────────────────────────────────────────
  pantanos_irrawaddy: [
    {
      practica: 'Arroz de aguas profundas sembrado al voleo en seco',
      periodo: 'Sistema de cultivo relevado en el municipio de Pantanaw en 2016-17, con entrevistas de julio de 2017',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'En la parte del delta donde el agua acumulada pasa de un metro, el agua no baja a tiempo para trasplantar, así que el arroz se siembra al voleo sobre seco: la preparación del lote se hace antes del monzón y la semilla queda puesta cuando llega la crecida. Las variedades de aguas profundas alargan el tallo para quedar por encima del agua que sube —la fuente las llama también arroz flotante— y rinden poco, que es el precio de seguir produciendo ahí; nombra tres, Taunghti, Sitpwar y Thaiyenet. No es un rincón del municipio: el campo de aguas profundas es la categoría más extensa de arrozal de monzón de Pantanaw, con el 57,92 % de la superficie sembrada. El riesgo también está medido: la inundación va de unos días a dos o tres meses, los terraplenes del río se rompen seguido, y en 2016-17 se perdieron más de 1.500 hectáreas de arroz ya logrado. El arroz de verano, de noviembre a marzo, va con riego o sobre la crecida que se retira.',
      fuentes: [
        { label: 'J. Myanmar Acad. Arts Sci. XVI(5) — Constraints and Opportunities of Rice-Based Farming System in the Ayeyarwady Delta: A Case of Pantanaw Township', url: 'https://www.maas.edu.mm/Research/Admin/pdf/21.%20Yi%20Yi%20Cho%20%20%28393-410%29.pdf' },
      ],
    },
  ],

  // ── La planicie inundable del Chao Phraya ───────────────────────────────────
  // Las dos entradas salen del mismo trabajo. La entrega traía una de ellas en
  // `chao_phraya_deciduo` citando un informe del IRD que hoy no abre —el sitio
  // está en mantenimiento—, y el proyecto que nombraba, entre Chai Nat y Sing
  // Buri, da 224 en RESOLVE y no 225: es planicie inundable, no bosque
  // deciduo. Molle y sus coautores cubren lo mismo en acceso libre.
  pantanos_chao_phraya: [
    {
      practica: 'Arroz de aguas profundas y arroz flotante de la planicie',
      periodo: 'Variedades tradicionales que la fuente describe reemplazadas gradualmente en los últimos cincuenta años; hasta hace poco quedaban 300.000 ha de planicie cultivadas con ellas',
      tipo: 'cultivo',
      vigencia: 'en_retroceso',
      detalle:
        'La planicie inundable del delta se cultivaba con variedades de aguas profundas y flotantes, que es la respuesta clásica a una lámina que sube sola y se queda meses: el arroz acompaña el nivel en vez de pelearlo. Los autores reconstruyen cómo las reemplazaron las variedades de alto rendimiento en uno o dos cultivos por año, usando la cuenca de drenaje de Bang Kum como caso, y hasta hace poco todavía quedaban unas 300.000 hectáreas de planicie con las tradicionales. El cambio subió el ingreso rural, y la fuente no lo discute; lo que señala es que vino con un régimen de agua nuevo cuyas consecuencias entre escalas no se habían considerado. Para quien diseña en una planicie que se inunda, el antecedente completo es ese y no sólo la variedad: la planta vieja toleraba el agua y la nueva necesita que el agua se controle, y el control se paga en otra parte del sistema.',
      fuentes: [
        { label: 'Southeast Asian Studies 10(1) — Intensification of Rice Cultivation in the Floodplain of the Chao Phraya Delta', url: 'https://www.jstage.jst.go.jp/article/seas/10/1/10_141/_article' },
      ],
    },
    {
      practica: 'El régimen de agua de la planicie y la cuenca de retardo',
      periodo: 'Régimen establecido con el reemplazo de variedades en los últimos cincuenta años; el plan oficial de "cachete de mono" se discute en el trabajo de 2021',
      tipo: 'agua',
      vigencia: 'en_uso',
      detalle:
        'Al cambiar la variedad hubo que cambiar el agua, y la planicie pasó a manejarse con un régimen nuevo de drenaje y retención que permite uno o dos cultivos de alto rendimiento por año. Los autores muestran que ese manejo trajo consecuencias negativas entre escalas que no se habían tenido en cuenta, y critican el plan del gobierno de volver a alterar el régimen de la zona como parte de la política de cuencas de retardo —el "cachete de mono"—: en vez de dar más flexibilidad de manejo y más capacidad de amortiguación a la planicie, como la política afirma, el trabajo concluye que socava las dos. Es la advertencia que acequia necesita tener escrita antes de proponer retención en una planicie inundable: la capacidad de amortiguar de una llanura no es una obra que se agrega, es un comportamiento que ya está ahí y que una obra puede desarmar.',
      fuentes: [
        { label: 'Southeast Asian Studies 10(1) — Intensification of Rice Cultivation in the Floodplain of the Chao Phraya Delta', url: 'https://www.jstage.jst.go.jp/article/seas/10/1/10_141/_article' },
      ],
    },
  ],

  // ── El delta del Río Rojo ───────────────────────────────────────────────────
  // El lugar de la entrega nombra tres: Khoái Châu y Hồng Châu dan 266, que es
  // esta ficha, y Bắc Ninh da 268, que no tiene ficha. El terraplén de Bắc Ninh
  // queda afuera de este polígono y va dicho en el detalle.
  pantanos_rio_rojo: [
    {
      practica: 'Terraplenes sobre los lomos naturales del cauce',
      periodo: 'Registrados en el Việt Sử Lược para la dinastía Lý, entre 1010 y 1225',
      tipo: 'agua',
      vigencia: 'historica',
      detalle:
        'Las crónicas registran terraplenes de mano de obra humana en dos lugares del delta: uno en la provincia de Bắc Ninh —que cae fuera de esta ficha— y otro en Khoái Châu y Hồng Châu, sobre los lomos naturales del cauce, el delta superior y la parte alta del delta inferior. El análisis de dónde están lleva a la conclusión que vale copiar: no eran obras de contención del río sino refuerzos de esos lomos naturales contra el agua de crecida en la margen externa de las curvas, y por eso alcanzaba con el trabajo de unos pocos pueblos en vez de una movilización de todo el delta. En Hồng Châu aparece además un terraplén chico en herradura. Y el punto que ordena todo lo demás: esos terraplenes servían al arroz de décimo mes, mientras que la mayor parte del delta ya se había ganado al agua con el arroz de quinto mes, que se cosecha antes de la temporada de crecida y no necesita terraplén —en esa zona las crónicas no registran ninguno—. O sea que la primera respuesta a la inundación no fue una obra: fue elegir un ciclo que termina antes de que llegue el agua, y la obra apareció sólo donde se quiso cultivar después.',
      fuentes: [
        { label: 'Japanese Journal of Southeast Asian Studies 18(2) — The Red River Delta during Lý Dynasty (1010-1225)', url: 'https://www.jstage.jst.go.jp/article/tak/18/2/18_KJ00000133587/_article/-char/en' },
      ],
    },
  ],

  // ── Sumatra ─────────────────────────────────────────────────────────────────
  // El montano se verificó dos veces porque el límite pasa por el medio: el
  // centroide del distrito de Siulak da 305 —el pinar, cuya ficha se llama
  // `pinar_sumatra`— y la aldea de Air Terjun, que es donde la fuente trabajó, da
  // 279. Un punto a dos kilómetros cambia la ficha, así que acá vale la aldea y
  // no el distrito.
  sumatra_bajo: [
    {
      practica: 'Jungle rubber, el caucho adentro de una agroforesta',
      periodo: 'Sistema caracterizado con datos nuevos y existentes de las tierras bajas de Sumatra, publicado en 2007',
      tipo: 'cultivo',
      vigencia: 'en_retroceso',
      detalle:
        'Agroforesta de caucho de bajos insumos cuya estructura se parece a la de un bosque secundario y en la que quien maneja la parcela tolera las especies silvestres que se instalan. La comparación que hace el estudio es contra bosque primario y contra plantación de caucho, y el resultado no es parejo: en helechos terrestres la riqueza del jungle rubber salió algo mayor que en el bosque primario, en aves similar, y en helechos epífitos, árboles y plantas vasculares en conjunto menor; para el subconjunto de especies de interior de bosque, menor. Contra la plantación de caucho, en cambio, fue mayor en todos los grupos. El límite va escrito porque es parte del dato: la conservación en este sistema está acotada por el manejo y por un ciclo de tumba y quema para replantar de unos cuarenta años. La fuente sitúa esto en las tierras bajas de la peneplanicie de Sumatra, donde el bosque primario prácticamente desapareció, y ahí está el argumento de diseño: en un paisaje empobrecido y cada vez más dominado por el monocultivo, un uso del suelo con forma de bosque sostiene diversidad que la plantación no sostiene.',
      fuentes: [
        { label: 'Agroforestry Systems 70 — Plant and bird diversity in rubber agroforests in the lowlands of Sumatra, Indonesia', url: 'https://link.springer.com/article/10.1007/s10457-007-9037-x' },
      ],
    },
  ],

  sumatra_montano: [
    {
      practica: 'Canela, café y papa en bosque comunitario (HKm)',
      periodo: 'Relevamiento de campo en la aldea Air Terjun, distrito de Siulak, regencia de Kerinci, publicado en 2024',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'Adentro del área de bosque comunitario —la figura indonesia de Hutan Kemasyarakatan, que habilita a las familias de alrededor a producir en el bosque— el estudio compara dos arreglos sobre el mismo terreno: canela en monocultivo y una agroforestería de canela, café y papa. Los dos dieron resultados rentables, y la conclusión es sobre el tiempo y no sobre el total: la ganancia y el retorno del capital llegan más rápido en el arreglo agroforestal, y la razón que da la fuente es simplemente que descansa en tres especies y el monocultivo en una. Es el argumento económico de la diversificación medido con análisis de costos, ingresos, tasa interna de retorno y período de repago, en una regencia de montaña donde la canela es el cultivo de renta establecido.',
      fuentes: [
        { label: 'ULIN: Jurnal Hutan Tropis 8(1) — Kelayakan usaha tani Hutan Kemasyarakatan (HKm) pola monokultur dan agroforestri di Desa Air Terjun Kabupaten Kerinci', url: 'https://e-journals.unmul.ac.id/index.php/UJHT/article/view/14535' },
      ],
    },
    {
      practica: 'Café arábica con semilla del propio cafetal, sobre la caldera del Toba',
      periodo: 'Relevamiento de la cadena de valor en la aldea Horsik, distrito de Ajibata, con datos de producción de 2018',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'La aldea tiene setenta familias y el café pesa más que el cacao: en 2018 salieron 23 toneladas de pergamino. La semilla no se compra, sale del cafetal que ya está —el trabajo dice que nunca se usa material certificado—, la plantación va a dos metros por dos, la primera cosecha llega entre el tercero y el cuarto año y después hay una ventana de cuatro o cinco meses con siete a catorce días de recolección cada mes. El cuello de botella que el estudio marca no está en el lote sino después: la fermentación convendría hacerla en agua corriente y se hace remojando en baldes, en la aldea no hay despulpadora —la máquina se compra en Parapat—, el secado al sol dura dos horas y lo que llega al acopiador es café seco. La selección de la cereza se aprende mirando, sin capacitación, y la fuente aclara que se dejó de lado para apurar la cosecha.',
      fuentes: [
        { label: 'SciTePress, ICOSOP 3 (2019) — The Coffee Value Chain Analysis to Support Farmers Livelihood in Horsik Village, Ajibata Sub-district, Toba Samosir District, North Sumatra', url: 'https://www.scitepress.org/Papers/2019/101227/101227.pdf' },
      ],
    },
    {
      practica: 'Pelak de frutales en la ladera, donde ya no alcanza el barbecho',
      periodo: 'Aldea de Semerap, al oeste del lago Kerinci; los mayores lo datan antes de la colonia holandesa y el relevamiento es del programa de campo de los primeros noventa, publicado en 2000',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'Huerto de varios estratos sobre la ladera, con durian y petai haciendo el dosel principal, frutales medianos como langsat y manggis en el medio y mucho clavo de olor abajo. Lo que hay que mirar es la renovación, porque ahí está el mecanismo: cuando el jardín se renueva se talan los árboles menos productivos y en el claro que queda se plantan especies que piden sol —jengkol, café, banano— y maderables como melaku y surian, que son justamente las que se instalan solas en los claros del bosque natural de al lado; los plantines de durian que quedan abajo son el dosel de la próxima vuelta. O sea que la renovación imita el claro del bosque en vez de abrir el jardín entero. Por qué funciona acá: el valle está a 780 m, llueve 2.500 mm al año con una seca de julio a agosto por debajo de los 100 mm y la media anual es de 23 °C, pero la franja de arrozal entre el lago y las laderas es angosta y no tiene riego suficiente para dos cosechas, la densidad es de 332 habitantes por kilómetro cuadrado y la parcela promedio es de 1,3 hectáreas. Los suelos de las lomas son inceptisoles y ultisoles poco fértiles, con una capa fina de tierra buena que en lo empinado se va con el agua. Los mayores de la aldea dicen que plantar árboles en lo que antes era barbecho es lo que enseñaron los antepasados para resolver dos problemas al mismo tiempo: la falta de tierra y una ladera que se desmorona. La producción es comercial —fruta, petai, clavo y café se venden— y de la misma parcela sale la madera de la casa, la leña de las ramas secas y la hoja de café para el kawa.',
      fuentes: [
        { label: 'ICRAF, IRD y Fundación Ford (2000) — Ketika kebun berupa hutan: Agroforest khas Indonesia, sección 2.4 «Pelak di Kerinci, Jambi»', url: 'https://publikasi.agroforestri.id/sites/all/modules/publication/data/softcopy/BK0055-04.pdf' },
      ],
    },
    {
      practica: 'Los tres caminos del cafetal de canela, en Jujun',
      periodo: 'Aldea de Jujun, regencia de Kerinci, mismo programa de campo; el libro es de 2000',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'Las dos primeras etapas son iguales para todos: durante dos años se siembran cultivos anuales junto con el café y la canela, y el café empieza a producir a los dos años y medio y sigue hasta cerca del octavo, cuando la sombra de la canela lo apaga. Ahí aparece la decisión, y la decisión es la práctica. Camino uno: se talan y cosechan las canelas en el año ocho o nueve, se poda el café a ras para que rebrote y se vuelve a los anuales, o sea a la etapa uno. Camino dos: se deja crecer la canela hasta los veinticinco años, se cosecha y entonces se vuelve a la etapa uno. Camino tres: se conservan los árboles útiles que se plantaron o que crecieron solos durante las dos primeras etapas, junto con la canela, y la parcela se vuelve un jardín mixto permanente, el pelak; la canela pasa a ser el estrato bajo y se poda en ciclo corto, y el jardín queda dominado por jengkol, canela, surian y kemiri, con el café debajo y el jengkol como el plantín más numeroso de los que se crían para el futuro. La parcela promedio es de 1,9 hectáreas. Lo que esto le dice a alguien que diseña no es qué especie poner: es que la misma parcela puede ser una rotación de ocho años, una de veinticinco o un jardín con forma de bosque que no se reinicia nunca, y lo que cambia entre las tres es cuánto se saca de una vez.',
      fuentes: [
        { label: 'ICRAF, IRD y Fundación Ford (2000) — Ketika kebun berupa hutan: Agroforest khas Indonesia, sección 2.4 «Pelak di Kerinci, Jambi»', url: 'https://publikasi.agroforestri.id/sites/all/modules/publication/data/softcopy/BK0055-04.pdf' },
      ],
    },
  ],


  // Dos entradas de un mismo polígono lumpeado: la ficha cubre el 229 —montano de
  // Java oriental y Bali— y el 288 —montano de Java occidental—, así que acá
  // conviven el talún de bambú de Soreang y el subak de Batukaru, a mil kilómetros
  // uno del otro. Soreang llegó propuesto como `java_occidental_bajo` y da 288; el
  // 289, que es el Java occidental bajo de verdad, sigue en cero.
  java_bali_montano: [
    {
      practica: 'Talun-kebun: el barbecho de bambú que devuelve la fertilidad',
      periodo: 'Estudio de caso en la aldea de Sadu, Soreang, Bandung, publicado en 2013; el ciclo que describe barbecha cuatro o cinco años',
      tipo: 'suelo',
      vigencia: 'en_retroceso',
      detalle:
        'El ciclo abre un talún de bambú de cuatro o cinco años, lo cultiva unos tres y lo deja volver a bambú, y el momento de abrir no lo marca el calendario sino el campo: la estación seca se reconoce porque se secan y caen las hojas del bambú apus, maduran los frutos del randu y suena la cigarra turaes, y la de lluvia porque brotan los tubérculos en el suelo, el gadung entre ellos. La apertura ocupa 30 a 50 tumbak —420 a 720 m²— y tiene pasos con nombre propio: desramar las cañas (nyacar), juntar los restos en pilas (ngeduk), carpir (mencug), talar la caña entera (nuar), quemar el resto (ngaduruk) y acarrear la ceniza a un cobertizo donde se guarda (ngangkut lebu); esa ceniza guardada es el primer abono y tapa los hoyos de siembra del poroto roay, y la segunda fertilización recién ahí agrega NPK. El bambú del corte tampoco se descarta: hace el cerco, los tutores del roay y las guías del paria, y además se vende, y durante el barbecho rebrota de los tocones hasta que a los cuatro o cinco años la hojarasca acumulada devolvió la fertilidad y la caña volvió a tener edad de corte. Sobre cuatro parcelas de 500 m² con barbechos de 16, 24, 36 y 72 meses el trabajo contó 67 especies —siete bambúes, 40 maderables y 20 frutales— y advierte que el sistema se pierde entre los más jóvenes, con el albasia y el maíz dulce desplazando al bambú y al roay.',
      fuentes: [
        { label: 'ICRAF, Prosiding Seminar Nasional Agroforestri 2013 — Sistem agroforestri tradisional berbasis tanaman bambu di Desa Sadu, Soreang, Jawa Barat', url: 'https://apps.worldagroforestry.org/sea/Publications/files/proceeding/PR0043-15/PR0043-15-6.pdf' },
      ],
    },
    {
      practica: 'Subak: el riego cooperativo que arranca en el lago del cráter',
      periodo: 'Red documentada desde el siglo IX; las redes de templos manejan la cuenca desde el siglo XI y los paisajes siguen en producción',
      tipo: 'agua',
      vigencia: 'en_uso',
      detalle:
        'El subak reparte el agua de manantiales y ríos por canales, túneles y compuertas que se manejan en común, y lo que ordena el reparto entre subaks vecinos es la red de templos: cada templo marca el nacimiento del agua o el punto por donde pasa camino abajo, así que el calendario ritual y el calendario de riego son el mismo. El bosque de cabecera que protege la fuente es parte del sistema y no un área aparte, y por eso la red puede regular el agua a escala de cuenca en una isla volcánica de laderas cortas y empinadas. Bali tiene alrededor de 1.200 colectivos de agua y entre 50 y 400 agricultores manejan el suministro de una sola fuente; casi todos los subaks tienen su código escrito, el awig-awig, que fija los derechos y las obligaciones del socio. De los cinco sitios que UNESCO inscribió sobre 19.500 hectáreas, dos caen en este polígono: el templo supremo de Pura Ulun Danu Batur, al borde del lago del cráter que se considera el origen de todo manantial y todo río, y las terrazas de Catur Angga Batukaru.',
      fuentes: [
        { label: 'UNESCO, Lista del Patrimonio Mundial 1194 — Cultural Landscape of Bali Province: the Subak System as a Manifestation of the Tri Hita Karana Philosophy', url: 'https://whc.unesco.org/en/list/1194/' },
      ],
    },
  ],

  // El paisaje de subak cruza el límite: Jatiluwih y Wongaya Gede (Batukaru) y el
  // lago Batur dan 229, y Mengwi y Pejeng dan 230. Por eso la práctica entra en las
  // dos fichas, cada una con los componentes que le tocan.
  java_oriental_bali_bajo: [
    {
      practica: 'Subak: el templo de paso en el tramo bajo del riego',
      periodo: 'Red documentada desde el siglo IX; el templo real de agua de Mengwi es del siglo XVIII',
      tipo: 'agua',
      vigencia: 'en_uso',
      detalle:
        'Acá abajo termina la cadena que el subak organiza arriba: el agua baja por canales, túneles y compuertas de manejo común y atraviesa templos que marcan su paso, de modo que la obra hidráulica y el calendario ritual son la misma cosa. Dos de los cinco sitios que UNESCO inscribió sobre 19.500 hectáreas caen en este polígono: el tramo bajo del paisaje de subak de la cuenca del Pakerisan, el sistema de riego más antiguo que se conoce en Bali, y el templo real de agua de Pura Taman Ayun, del siglo XVIII, en Mengwi. Bali tiene alrededor de 1.200 colectivos de agua, entre 50 y 400 agricultores manejan el suministro de una misma fuente, y casi todos los subaks tienen su código escrito —el awig-awig— con los derechos y las obligaciones del socio. La ficha de UNESCO no da por segura la continuidad: ningún componente está amenazado hoy, pero señala que el paisaje de terrazas es muy vulnerable al cambio de prácticas agrícolas y a la presión del turismo.',
      fuentes: [
        { label: 'UNESCO, Lista del Patrimonio Mundial 1194 — Cultural Landscape of Bali Province: the Subak System as a Manifestation of the Tri Hita Karana Philosophy', url: 'https://whc.unesco.org/en/list/1194/' },
      ],
    },
  ],

  // Punggur Kecil y Punggur Besar dan 273, la ficha que la entrega propuso. El PDF
  // del artículo es un escaneo sin capa de texto; el resumen se leyó en la página
  // del artículo, que es la URL que queda citada.
  pantanos_borneo_suroeste: [
    {
      practica: 'Arroz de variedad local en el pantano de marea, contra el paquete de intensificación',
      periodo: 'Experiencia de proyecto de 2008-2009 en Punggur Kecil y Punggur Besar, Kubu Raya, publicada en 2020',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'El Estado indonesio viene gastando desde los años setenta en obras para intensificar el arroz de los pantanos de marea, y el trabajo arranca constatando que los casos de éxito son muy pocos. Los agricultores rechazan ese paquete y eligen variedades locales por dos razones que son de diseño antes que de gusto: bajan el costo de la campaña y liberan tiempo para atender el resto de la chacra. Sobre esa base prefieren además una mezcla de perennes elegida según lo que necesita cada familia, y los tres casos del estudio están tomados en parcelas de desborde tipo B, C y D —la clasificación local según hasta dónde llega la marea—, porque la decisión cambia con el tipo de desborde. La conclusión es que una agricultura de base agroecológica es la forma más adaptativa de optimizar ese arroz local, no de reemplazarlo.',
      fuentes: [
        { label: 'Indonesian Journal of Geography 52(2), Universitas Gadjah Mada — Tidal Swamps Development in West Kalimantan: Farmers Prefer A Rational-Moderately Strategy', url: 'https://journal.ugm.ac.id/ijg/article/view/46148' },
      ],
    },
  ],

  // Mansalay, Bulalacao y Bongabong —las tierras altas hanunóo del sur de Mindoro—
  // dan 248, la ficha que la entrega propuso.
  mindoro: [
    {
      practica: 'Roza anual de media hectárea con los tubérculos plantados antes del fuego',
      periodo: 'Fotografiada en 1953; la fuente la describe como una rotación de campos sostenida por generaciones',
      tipo: 'fuego',
      vigencia: 'historica',
      detalle:
        'Cada familia abría al año una parcela de media hectárea, preferentemente sobre bosque secundario maduro, con cuchillo, hacha y fuego, y siempre a distancia caminable de un caserío de cinco o seis hogares. El orden del año es lo que vale: tala a principios de primavera; en marzo se plantan las raíces con palo cavador en el campo ya cortado pero todavía sin quemar, porque esos tubérculos sobreviven a la quema; en abril se quema avanzando por un cortafuego y el claro entero arde en menos de una hora; en mayo se cerca —hace falta por el ganado y por los animales silvestres— y los palos que quedaron parados sirven de tutores de ñame y después de leña; en junio se siembra el arroz dejando caer un puñado mezclado con semillas de otras plantas de comer en el hoyo que abre el palo. Sobre el arroz, el maíz, el banano, los ñames y la batata se intercalan más de ochenta cultivos, y la parcela se carpe y se cuida durante los primeros seis meses. La fuente atribuye la continuidad a dos cosas y no a una: condiciones de clima favorables y un conocimiento fino de la flora local.',
      fuentes: [
        { label: 'FAO, Unasylva 11(4) — Hanunóo agriculture: an example of shifting cultivation in the Philippines, de Harold C. Conklin', url: 'https://www.fao.org/4/x5385e/x5385e05.htm' },
      ],
    },
  ],

  // San Fernando, Bukidnon da 246. El municipio importa: Malaybalay, a 40 km, da
  // 247, que es la ficha vecina. La entrega nombró el municipio y por eso se pudo
  // resolver de una.
  mindanao_montano: [
    {
      practica: 'Guardar la diversidad del arroz de secano como semilla propia',
      periodo: 'Relevamiento de noviembre de 2010 a mayo de 2011 en 24 barangays de diez municipios y dos ciudades de Bukidnon',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'El relevamiento juntó 140 variedades y líneas locales de arroz de secano, y 82 de esas 140 —el 59 %— salieron de un solo municipio, San Fernando, cuya población es en su mayoría matigsalug. Sobre trece caracteres de semilla medidos la diversidad resultó alta, con índices de Shannon-Weaver entre 0,76 y 0,88: no es un puñado de variedades repetidas, es un acervo ancho. De las 45 entrevistas salen razones de uso que no son agronómicas —consumo de la casa, ofrenda y ocasiones especiales— y una que sí lo es: con estas variedades se baja el insumo químico. Para los matigsalug, dice la fuente, esas variedades sostienen sus creencias y son una marca propia del grupo, y el trabajo cierra pidiendo seguir colectando en el resto de Bukidnon antes de perder lo que queda.',
      fuentes: [
        { label: 'Philippine E-Journals — Seed Diversity and Utilization of the Upland Rice Landraces and Traditional Varieties from Selected Areas in Bukidnon, Philippines', url: 'https://ejournals.ph/article.php?id=2942' },
      ],
    },
  ],

  // Caridad y Mailhi, los dos sitios del estudio cerca de Baybay, dan 247. La
  // entrega citaba la caracterización de 2011, que está en una revista de pago; se
  // reemplazó por el trabajo de 2016 del mismo grupo, abierto, que además mide la
  // luz que pasa.
  mindanao_visayas_oriental: [
    {
      practica: 'Abacá a la sombra: bajo cocal viejo o bajo plantación de nativas',
      periodo: 'Dos sitios cerca de Baybay, Leyte —Caridad a 122 m y Mailhi a 351 m—, con seguimiento mensual de septiembre de 2003 a abril de 2004',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'El abacá es un cultivo de sombra, y el trabajo compara los dos arreglos que lo sostienen en la cordillera de Leyte: bajo cocotero y bajo rainforestation, que es la plantación de árboles nativos para rehabilitar tierra degradada. Lo que decide es cuánta luz pasa: bajo el cocal llega el 33 % de la radiación arriba del abacá y el 11 % debajo de su propio dosel, bajo la plantación de nativas el 36 % y el 9 %, y la fracción que transmite un cocotero depende de la edad de la palma —alrededor del 20 % entre los 8 y los 25 años y cerca del 50 % a los 40—, así que un cocal viejo deja luz suficiente y uno joven no. El mejor arreglo medido fue el de árboles nativos con abacá, porque la plantación de nativas además mejora la calidad del suelo del agroecosistema; en los dos casos la densidad es alta, así que la fuente recomienda fertilizar y usar material de plantación sano, y pide mirar topografía y exposición al viento antes de elegir el sitio. Hay una advertencia de establecimiento que conviene no perder: el hijuelo trasplantado adelgaza en lugar de engrosar los dos primeros meses —de 6,7 a 4,0 cm de diámetro basal— y la actividad fisiológica recién se recupera entre el quinto y el séptimo mes, cuando rebrota la raíz, de modo que una seca corta justo después de plantar agrava la caída.',
      fuentes: [
        { label: 'Annals of Tropical Research 38(1):19-35, Visayas State University — Growth Performance of Abaca (Musa textilis Née) Integrated in Multi-strata Agroecosystems', url: 'https://atr.vsu.edu.ph/index.php/ATR/article/view/207' },
      ],
    },
  ],

  // ══ Fase 6, lotes 8 a 10 (04/11/2026) ══════════════════════════════════════
  //
  // De 18 entradas entraron 7, y el motivo dominante no fue la fuente: seis
  // cayeron en un polígono que todavía no tiene ficha o que ya tiene esa misma
  // práctica escrita. Las tres fichas nuevas de acá abajo —y las dos entradas
  // que se sumaron a `sumatra_montano` y la que se sumó a `luzon_bajo`— son lo
  // que aguantó. El veredicto completo, con las nueve que no entraron, está en
  // `_research/_encargos/RESPUESTAS_PRACTICAS_FASE_6_LOTES_08_09_10.md`.

  // ── Los Ghats del norte, las dos fichas que abren ───────────────────────────
  // Las dos salen del mismo taluka de Mulshi, distrito de Pune, y las separa la
  // cresta: Kolavade, con la coordenada que publica la propia tabla del artículo
  // (18°27'18.66" N, 73°33'30.93" E), da 254; Paud, diez kilómetros al noreste y
  // del lado seco, da 253. Las dos fichas estaban en cero, y la del deciduo se
  // había quedado sin ninguna candidata justamente cuando la coordenada de
  // Kolavade mudó esa entrada del 253 al 254.
  ghats_norte_montano: [
    {
      practica: 'El devrai de Kolavade: el fideicomiso del templo aplica la regla del bosque',
      periodo: 'Quince devrai del Mulshi relevados con siete entrevistas a sacerdotes y noventa y tres semiestructuradas; artículo publicado el 10 de noviembre de 2014, que fecha en las dos décadas anteriores la pérdida del sentimiento protector',
      tipo: 'recoleccion',
      vigencia: 'en_retroceso',
      detalle:
        'Los devrai son parches de bosque de una a ocho hectáreas dedicados a la deidad del lugar, y lo que los sostiene no es un alambrado sino una regla oral: qué recursos se pueden sacar y cuáles son tabú se transmite de persona a persona sin nada escrito, y lo saben no sólo los sacerdotes sino la mayoría de los vecinos de cada aldea. El relevamiento midió el uso real sobre los quince: en nueve se pueden juntar ramas caídas secas como leña, en seis se permite pastorear ganado, en ocho se juntan frutos de Mangifera indica y Artocarpus heterophyllus, de agosto a octubre se sobrecosechan flores de Curcuma elata para el Ganesh, y en dos se extrae toddy. En Kolavade —deidad Bhiravnath, estado "amenazado"— los vecinos constituyeron un fideicomiso del templo, y el fideicomiso es el que implementa las reglas locales. Dos cosas que un relevamiento de territorio puede usar directo: los parches no están medidos ni demarcados por el servicio forestal ni por el panchayat, así que el límite es flexible y lo marca el uso; y el artículo observa que los devrai suelen estar asociados a un manantial naciente y que su suelo es mejor que el de los terrenos vecinos, o sea que el devrai no está donde quedó lugar, está donde está el agua. El retroceso también está fechado: en las dos décadas anteriores al estudio se vendieron grandes paños a especuladores por la suba del precio de la tierra, y los sacerdotes jóvenes dejaron de hacer la ceremonia del grano (Kaul) con la que antes se negaba permiso para talar. Del total, 40 % protegidos, 40 % amenazados y 20 % destruidos.',
      fuentes: [
        { label: 'Vipat y Bharucha (2014) — Sacred Groves: The Consequence of Traditional Management, Journal of Anthropology 2014: 595314 (acceso abierto, CC BY; el sitio del editor y los espejos de CORE y Wiley responden con verificación anti-bot)', url: 'https://doi.org/10.1155/2014/595314' },
        { label: 'Semantic Scholar — copia abierta del mismo PDF (CC BY), por si el editor sigue cerrado por el camino', url: 'https://pdfs.semanticscholar.org/9de4/b81aaeac6a88852ddf90b337874c1393bde8.pdf' },
      ],
    },
  ],

  // ── Los Ghats del norte, el deciduo ─────────────────────────────────────────
  // La sexta de la repesca y la única que el encargo pidió sin tener candidata:
  // una práctica del lado seco de la cresta, al este de Paud. Paud da 253 por el
  // geocodificador y también noventa metros más al este, así que no está sobre el
  // borde.
  ghats_norte_deciduo: [
    {
      practica: 'El riego de Paud: agua del río o de la napa, y el equipo que se presta entre vecinos',
      periodo: 'Aldea de Paud, taluka de Mulshi, distrito de Pune; la transformación que el estudio describe cubre los últimos cincuenta años y la situación es la del artículo, publicado el 17 de marzo de 2022',
      tipo: 'agua',
      vigencia: 'en_uso',
      detalle:
        'Paud son cuatro mil habitantes treinta kilómetros al oeste de Pune, al sur del río Mula, y el arrozal es uno de los medios de vida principales: en 2011 el 18 % de los residentes vivía del campo. Antes la siembra la decidía la lluvia del año; hoy depender de la precipitación es riesgoso por la variabilidad y porque las variedades nuevas piden más agua, así que muchos productores invirtieron en sistemas que traen agua del río o bombean de la napa. Lo que conviene no perder es la segunda mitad de la frase, porque es la parte de diseño: el acceso al agua pasó a depender de la capacidad financiera, y eso creó jerarquías entre usuarios. Como no hay asociaciones formales ni apoyo institucional, aparecieron acuerdos informales entre vecinos para compartir el acceso o el equipo —que es la pieza replicable—, pero el mismo vacío formal deja al productor de menos capital dependiendo del que puso la bomba. Para quien planifica un predio en este lado seco de la cresta: la obra de riego y el arreglo de quién la usa son la misma decisión, y la segunda no se resuelve después.',
      fuentes: [
        { label: 'Reddy, Butsch, Lossau y otros (2022) — Planning for Livelihoods Under Hydrosocial Uncertainty in Periurban Pune, Frontiers in Water 4: 831464 (acceso abierto)', url: 'https://doi.org/10.3389/frwa.2022.831464' },
      ],
    },
  ],

  // ── Los Ghats del sur, el montano ───────────────────────────────────────────
  // La ficha es la que propuso la entrega y se queda, pero por el núcleo
  // documentado de la comunidad y no por una coordenada resuelta: las cuatro
  // aldeas kurichiya que la fuente agradece no resuelven en el geocodificador, y
  // Wayanad está partido en dos. Mananthavady, Kammana, Thirunelly y Kalpetta dan
  // 271, que es esta ficha; Pulpally y Sulthan Bathery, al este del mismo
  // distrito, dan 270, que es `ghats_sur_deciduo` —la que volvió vacía en este
  // mismo lote—. La entrega dijo que la página no muestra fecha: la muestra en sus
  // propios metadatos, 12 de julio de 2004.
  //
  // La segunda entrada llegó el 11/11/2026 propuesta para `ghats_sur_deciduo`, el
  // 270, y se queda acá por el mismo motivo pero medido mejor: el artículo publica
  // cinco sitios de encuesta con coordenada —Mananthavady, Edavaka, Panamaram,
  // Pulpally y Thrissileri— y **los cinco dan 271**. No hace falta discutir el
  // caso raro: la coordenada que el artículo imprime al lado de "Pulpally"
  // (11,6732 N / 76,1833 E) cae trece kilómetros al sur del pueblo de Pulpally, en
  // el 271, mientras el pueblo mismo da 270. Cuando el lugar declarado y la
  // coordenada publicada no coinciden, vale la coordenada: es la que dice dónde se
  // relevó. El 270 sigue en cero.
  ghats_sur_montano: [
    {
      practica: 'Los tres vayal: el arrozal clasificado por dónde está en el valle',
      periodo: 'Conocimiento kurichiya de Wayanad relevado por la Fundación M.S. Swaminathan con apoyo de la cooperación suiza; artículo publicado en julio de 2004',
      tipo: 'agua',
      vigencia: 'en_uso',
      detalle:
        'Los kurichiya no tienen un arrozal, tienen tres, y los distinguen por cuatro cosas: agua disponible, composición del suelo, fertilidad y posición del lote. El kuni vayal es la media loma suave al pie del cerro, donde la pendiente se encuentra con el plano: más tierra y menos barro, poca capacidad de retención, casi nunca se encharca, se cultiva a secano con una sola cosecha en la temporada nancha —de mayo o junio a noviembre o diciembre—, lleva variedades cortas y tolerantes a la seca, y es el único que se abona, con ceniza y bosta, porque es el menos fértil. El kundu vayal es el plano del fondo del valle, con agua parada toda la temporada de lluvia, suelo arcilloso con poca arena que retiene mucho y drena mal, lo que lo deja mojado más tiempo y le sube el riesgo de plagas; va con variedades de ciclo medio. El koravu vayal, también llamado aathi, es la variante pantanosa y rara del anterior: el perfil es como un almohadón, prácticamente sin tierra ni arena, no se puede caminar encima sin hundirse —por eso todas las labores las hacen los hombres y no se puede arar con animales—, es naturalmente fértil así que no se abona o casi, y lleva variedades largas y tolerantes a la inundación. Para qué sirve la clasificación: para elegir la variedad y el insumo de cada lote, y para repartir el trabajo, porque el transplante necesita mucha gente junta y tener variedades de distinta duración permite correr las fechas en vez de amontonarlas. Dos cosas que la fuente agrega y conviene no perder: los kurichiya son matrilineales, la tierra es de propiedad colectiva y no la pasan a cultivos de renta; y cuentan que cuando un arrozal se convierte, las verduras silvestres que juntaban en él se vuelven raras y las que crecen en el bananal o el arecanal ya no se juntan por el agroquímico.',
      fuentes: [
        { label: 'LEISA India, AME Foundation — Vayals: a traditional classification of agricultural landscapes in Kerala', url: 'https://www.leisaindia.org/vayals-a-traditional-classification-of-agricultural-landscapes-in-kerala/' },
      ],
    },
    {
      practica: 'Las ramas que se mecen sobre el arrozal, para herir al defoliador escondido',
      periodo: 'Encuestas en zonas arroceras tribales de Wayanad entre 2020 y 2022, con 348 productores entrevistados y 86 que dieron detalle de control de plagas; ensayos en las campañas Kharif de 2020 a 2022; publicado en julio de 2025',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'Contra las larvas y los defoliadores que se esconden dentro de la hoja enrollada, donde un barrido no llega, los productores mecen sobre el cultivo ramas de Ficus hispida, Artemisia nilagarica y Ziziphus oenopolia: la textura áspera de las hojas de las dos primeras y las espinas de la tercera son las que hieren a Cnaphalocrocis medinalis, Helcystogramma arotraeum y Leptispa pigmaea. Con el mismo gesto usan hojas de lemongrass (Cymbopogon citratus) picadas, cuya sílice y pelos rígidos lastiman a las orugas de C. medinalis o las dejan más expuestas a los pájaros. Alrededor hay un repertorio entero del mismo orden: barrido con muram —el aventador de bambú— o con red, recolección a mano de los estadios inmaduros, y olores como repelente, flores de Cycas circinalis y sardina seca contra las chinches del arroz. Lo que importa para no leer de más: el ensayo del trabajo midió las formulaciones que se pulverizan —suero diluido, aminoácidos de pescado, extracto de semilla de neem, emulsión de tabaco, jeevamrutham—, que bajaron la incidencia de un 33,7-41,5 % en el testigo a un 14,2-18,5 % tratado. El método mecánico de las ramas está documentado y descrito, pero no es uno de los tratamientos medidos, y los autores piden validación científica antes de integrar todo esto a un esquema formal de manejo de plagas.',
      fuentes: [
        { label: 'Sreejina, Nasser y Nandakumar (2025) — Compiling the wisdom of Kerala\'s indigenous farmers: A traditional rice pest management calendar, Indian Journal of Traditional Knowledge 24(7): 627-638 (acceso abierto; el repositorio NOPR del CSIR no responde, esta es la ruta de la revista)', url: 'https://or.niscpr.res.in/index.php/IJTK/article/view/10870' },
      ],
    },
  ],

  // ── La tierra baja de Java occidental ───────────────────────────────────────
  // Las dos entradas llegaron con la ficha bien, que en este lote fue la
  // excepción: Cisolok da 289 y Sagaranten da 289. Vale anotar el contraste de la
  // primera, porque es fino y es el que importa: la sede de la kasepuhan
  // Ciptagelar, río arriba, da 288 —montano, donde ya está el talún-kebun— y los
  // arrozales de Sukarame de los que habla la fuente dan 289. La tradición cruza
  // el límite; los lotes medidos, no.
  java_occidental_bajo: [
    {
      practica: 'Una sola cosecha al año con arroz local, en los caseríos de Ciptagelar',
      periodo: 'Caseríos de Lebak Lengsir y Pamokoan, aldea de Sukarame, Cisolok, Sukabumi; imagen satelital de 2018 y trabajo de campo publicado en 2020',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'Los hogares conservan variedades locales y cosechan una vez al año, que es la regla de la comunidad kasepuhan Ciptagelar, de Banten Kidul. El hallazgo del estudio no es la descripción sino el límite: cruzando imagen satelital de alta resolución de 2018 con entrevistas y observación, los arrozales con ese régimen aparecen únicamente en los dos caseríos cuyas familias siguen la tradición, y no en el resto de la aldea. O sea que la regla se ve desde arriba como un cambio de uso del suelo, y eso es lo que un relevamiento de territorio puede leer sin preguntarle a nadie: donde la regla termina, la parcela cambia de forma. Para quien diseña, la cosecha única con semilla propia no es un déficit de productividad que haya que corregir, es una decisión que ordena el calendario entero y que tiene un borde cartografiable.',
      fuentes: [
        { label: 'Jurnal Pendidikan Geografi 25(1), Universitas Negeri Malang — The local wisdom and land use of paddy field in Sukarame Village, Cisolok Sub-district, Sukabumi Regency', url: 'https://doi.org/10.17977/um017v25i12020p017' },
      ],
    },
    {
      practica: 'Pekarangan: cinco capas alrededor de la casa',
      periodo: 'Kampung Cigaluga, aldea de Pasanggrahan, Sagaranten, Sukabumi; medición de campo del 24 de junio al 8 de agosto de 1989',
      tipo: 'cultivo',
      vigencia: 'historica',
      detalle:
        'El huerto de la casa está ordenado en cinco capas medidas, cada una con su altura y su dominante: hasta 1 m y de 1 a 2 m manda el grupo ornamental, de 2 a 5 m los alimenticios, de 5 a 10 m los frutales y arriba de 10 m los industriales. El número que hace útil a este trabajo es la comparación con el talún-kebun de la misma aldea, porque los dos se midieron juntos: en 89 pekarangan que suman 13.738 m² se registraron 186 especies, con un índice de Shannon de 5,82, y en el talún-kebun, sobre 14.550 m², 75 especies y 4,61. A igual superficie el huerto de la casa llevaba dos veces y media las especies del monte frutal de al lado, y esa es la razón por la que la capa chica pegada a la vivienda no es un detalle del diseño sino la pieza más diversa del predio. Lo que está fechado es el inventario y no el huerto: la medición es de 1989 y la fuente no dice qué quedó después.',
      fuentes: [
        { label: 'Repositorio IPB University, trabajo final de grado (1990) — Komposisi dan Struktur Sistem Agroforestri Tradisional di Desa Pasanggrahan, Sukabumi Jawa Barat', url: 'https://repository.ipb.ac.id/handle/123456789/138808' },
      ],
    },
  ],

  // ── La llanura del Ganges, arriba ───────────────────────────────────────────
  // Muzaffarnagar da 287 y 287 es esta ficha: la segunda de las tres que llegaron
  // con el id correcto. La parcela está nombrada y fotografiada en un manual, y el
  // mecanismo sale del texto que la rodea, no de la foto.
  gangetica_superior: [
    {
      practica: 'Álamo en hileras pareadas, con el cultivo en el callejón',
      periodo: 'Parcela de Rasulpur-Jattan, Muzaffarnagar, de un año y medio, publicada en un manual de 2017; el álamo llegó a los productores de la región en los años setenta',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'La geometría es el arreglo: 18 m entre pares de hileras, 2 m entre las dos hileras del par y 1 m entre plantas, con el clon G 48, de modo que queda un callejón ancho para el cultivo agrícola. El mecanismo por el que se prefiere va en los dos sentidos y la fuente lo dice así: el cultivo paga la rotación del árbol, y el riego y la carpida que el cultivo necesita hacen crecer más rápido al álamo. Lo que cambia con los años no es el árbol sino el cultivo, y el manual lo separa por posición: con el álamo en los bordes del lote se pueden hacer los cultivos de kharif y de rabi durante toda la rotación, mientras que en plantación en macizo los kharif de siempre aguantan sólo dos años y después hay que pasar a cultivos que toleran sombra —jengibre, cúrcuma—, con los de rabi siguiendo normalmente. La rotación para madera laminada es de 6 a 8 años, y las combinaciones más comunes de la región son álamo con trigo y álamo con mostaza. Un dato de origen que conviene leer junto con el resto: el álamo no es una práctica heredada, llegó a las chacras de Punjab, Haryana y el oeste de Uttar Pradesh en los años setenta con un programa de extensión de una industria de fósforos financiado por el banco agrícola nacional, así que lo que sostiene al sistema es que haya quien compre la madera.',
      fuentes: [
        { label: 'CIFOR-ICRAF — Promising Agroforestry Tree Species in India', url: 'https://www.cifor-icraf.org/publications/downloads/Publications/PDFS/B17969.pdf' },
      ],
    },
  ],

  // ══ Las cuatro que destrabaron las fichas de fase 4 (06/11/2026) ═══════════
  // Tres esperaban ficha desde los lotes 2, 3 y 6 de fase 6, y la cuarta salió
  // de partir una entrada por el polígono: el trabajo de Khin fotografía dos
  // prácticas distintas en dos ecorregiones distintas.

  // ── El manglar habitado del Sundarbans ─────────────────────────────────────
  // Esperaba ficha desde el lote 3 de fase 6. El informe cubre seis bloques y
  // RESOLVE los parte: Gosaba, Kakdwip, Patharpratima, Sagar e Hingalganj dan
  // 323 —esta ficha— y Sandeshkhali da 282, el pantano de agua dulce.
  manglares_sundarbans: [
    {
      practica: 'Las variedades de arroz que aguantan sal, que volvieron después del Aila',
      periodo: 'Variedades de la época del poblamiento de las islas, entre fines del siglo XIX y principios del XX; desplazadas después de la Revolución Verde y en recuperación desde el ciclón Aila de 2009; relevamiento de 157 hogares en 2016-17',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'Las islas se poblaron desmontando manglar, y el arroz con el que se las sembró era de variedades locales tolerantes a la sal, elegidas para ese suelo y ese clima. La Revolución Verde las reemplazó por variedades de alto rendimiento, y lo que mostró el ciclón Aila de 2009 fue el precio de ese cambio: la marea de tormenta inundó con agua salada casi toda la superficie de esas islas, la pérdida de la cosecha fue total y empujó una migración grande de adultos en edad de trabajar. De ahí sale la práctica que el informe documenta: volver a las variedades locales, no para rendir más sino como seguro contra la pérdida total. Lo hacen productores por su cuenta y algunas ONG locales, y pudieron hacerlo porque muchas de esas variedades habían sobrevivido en cantidades chicas en rincones de las islas más remotas. El informe trae el ranking que los propios productores hacen por tolerancia a la sal, y ahí está el mecanismo económico que decide cuál se difunde y cuál no: la que está en todo el delta es Dudhersar, que es de tolerancia media, y se difunde porque a pesar de rendir poco el precio que consigue la sobrecompensa; las de tolerancia alta que la ciencia identificó y que se cultivan en el Sundarbans —Darsal, Nona Bokra, Talmugur— no consiguen ese premio de precio y quedan en bolsones, confinadas a hogares vecinos entre sí. O sea que lo que limita la difusión de la variedad más tolerante no es agronómico sino de mercado. El relevamiento cubrió 157 hogares en 15 panchayats de seis bloques de North y South 24 Parganas.',
      fuentes: [
        { label: 'Ministerio de Agricultura de la India (desagri) — A Study on Indigenous Rice Varieties in Sundarban Delta and Their Role in Ensuring Local Food Security in the Face of Climate Change Threats (2016-17)', url: 'https://desagri.gov.in/wp-content/uploads/2024/03/2016-17-Indigenous-rice-varieties-in-Sundarban-delta-and-role-in-local-food-security-in-the-face-of-climate-threa.pdf' },
      ],
    },
  ],

  // ── La zona seca de Myanmar ────────────────────────────────────────────────
  // Esperaba ficha desde el lote 2 de fase 6. La entrega la había puesto entera
  // en `irrawaddy_deciduo`, y el polígono la parte en dos: el intercalado de
  // Nyaung-U es 294 —esta ficha— y la rotación de Pyinmana es 235, que es
  // justamente la ficha que la entrega proponía. Las dos entran, cada una donde
  // cae. Kyaukpadaung y Meiktila también dan 294; Thazi y Yamethin dan 235.
  bosques_secos_irrawaddy: [
    {
      practica: 'Maní y sésamo en la misma parcela de secano, en Nyaung-U',
      periodo: 'Registrado en el municipio de Nyaung-U en noviembre de 2009, en un relevamiento de estrategias frente a la sequía de la zona seca',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'En el secano de la zona seca el maní y el sésamo se intercalan en la misma parcela. El trabajo lo documenta con fotografía de campo en el municipio de Nyaung-U, en noviembre de 2009, y lo ubica dentro de las respuestas de la región a la sequía, junto con la diversificación de cultivos y las variedades resistentes. El contexto que le da sentido lo describe la misma fuente y conviene leerlo entero antes de copiar el arreglo: la zona seca tiene suelo de muy baja fertilidad, lluvia errática y degradación alta de la tierra, y la producción agrícola depende desde hace siglos del agua de las represas grandes y chicas y del riego por tanque. En 2009 el área bajo riego llegaba a cerca del 30 % de la superficie sembrada del país, y la misma década había traído un monzón que entraba más tarde que lo habitual y un patrón de precipitación cambiado. En esas condiciones el intercalado no es una técnica de intensificación: es un reparto de riesgo entre dos cultivos de distinta duración en el mismo suelo, para que algo de la parcela coseche cuando la lluvia falla. La otra foto del mismo relevamiento, del municipio vecino de Kyaukpantaung, es de plantas de maní sufriendo sequía: el arreglo reparte el riesgo, no lo cancela.',
      fuentes: [
        { label: 'Khin Lay Swe 2011 — Coping strategies with drought and agricultural development in dry zone, Myanmar, Center for Southeast Asian Studies, Universidad de Kioto', url: 'https://pas.cseas.kyoto-u.ac.jp/member_gyoseki/khin/khin2011-1.pdf' },
      ],
    },
  ],

  // ── El bosque deciduo húmedo del Irrawaddy ─────────────────────────────────
  // La otra mitad del mismo trabajo: Pyinmana da 235, y Thazi —donde están las
  // bombas de pedal y los pozos someros— también. Esta ficha estaba sin ninguna
  // práctica.
  irrawaddy_deciduo: [
    {
      practica: 'Poroto negro después del arroz, y el arroz secándose sobre el camellón',
      periodo: 'Registrado en el municipio de Pyinmana en noviembre de 2009',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'Después de cosechar el arroz, la misma parcela va a poroto negro. El trabajo lo documenta con fotografía de campo en el municipio de Pyinmana, en noviembre de 2009, y el pie de foto agrega el detalle que explica cómo se encadena una cosa con la otra: el arroz cosechado se seca al sol sobre el camellón de la parcela, de modo que la era y el lote son el mismo lugar y la rotación no espera a que se libere otro espacio. La fuente ubica la rotación entre las respuestas a la sequía de la región, junto con el intercalado de maní y sésamo que registra más al oeste, ya en la zona seca propiamente dicha. Dos cosas del entorno, de la misma fuente, que cambian cómo se lee esto: el riego de la región se apoya desde hace siglos en represas y tanques, y en las dos décadas previas al relevamiento se habían instalado 228 represas, 322 estaciones de bombeo desde ríos, 7.974 estaciones de captación de agua subterránea y 658 represas rurales chicas; y en el mismo municipio vecino de Thazi el trabajo fotografía bombas de pedal y pozos someros para bombear agua subterránea. La rotación de secano y el pozo conviven.',
      fuentes: [
        { label: 'Khin Lay Swe 2011 — Coping strategies with drought and agricultural development in dry zone, Myanmar, Center for Southeast Asian Studies, Universidad de Kioto', url: 'https://pas.cseas.kyoto-u.ac.jp/member_gyoseki/khin/khin2011-1.pdf' },
      ],
    },
  ],

  // ── El matorral espinoso del Decán ─────────────────────────────────────────
  // Esperaba ficha desde el lote 6 de fase 6, y además esperaba fuente: la que
  // traía la entrega, en `eacpm.gov.in`, no responde por ningún camino. Esta
  // entra por la ficha hidrogeológica del distrito de Dhule, que abre, es de la
  // propia agencia de aguas de Maharashtra y da el conteo.
  matorral_espinoso_decan: [
    {
      practica: 'El phad: sacar agua del río, pasarla por los campos y devolverla',
      periodo: 'La administración de aguas de Maharashtra le atribuye, según el registro, un origen de más de mil años; 36 bandharas contados en el distrito de Dhule, muchos en buen estado y funcionando',
      tipo: 'agua',
      vigencia: 'en_uso',
      detalle:
        'El phad bandhara es un azud de derivación: no embalsa el río, lo desvía. El agua sale del cauce, se conduce por un sistema de canales a través de los campos y vuelve a soltarse al río aguas abajo. Lo que lo distingue de una represa es eso último, que el agua está de paso y no almacenada, y lo que lo distingue de un pozo es que el recurso es compartido y el reparto entre parcelas es una decisión del conjunto. La agencia de aguas subterráneas del estado lo presenta como aquello por lo que el distrito de Dhule es conocido, cuenta 36 en el distrito y dice que muchos están en buen estado y funcionando. Para leer qué resuelve, los números del mismo distrito: la lluvia media anual que esa agencia publica son 512 mm, tres de los cuatro tahsils están declarados propensos a sequía, y el nivel del agua subterránea sobre basalto baja de 2 a 5 m en la temporada de lluvia a 8 a 12 m en verano. En ese cuadro, un sistema que toma agua del río cuando corre y la reparte por turnos entre bloques de parcelas es la diferencia entre una cosecha y ninguna. La misma fuente marca el límite de la práctica sin decirlo: la mayor parte del distrito no está bajo riego y el cultivo depende del monzón, así que el phad define un área de mando y no una condición general de la región.',
      fuentes: [
        { label: 'GSDA Maharashtra — ficha hidrogeológica del distrito de Dhule (phad bandharas, geología y niveles de agua)', url: 'https://gsda.maharashtra.gov.in/en-dhule-district/' },
      ],
    },
  ],
  // ══ Cierre de Indomalaya, 13/12/2026 ═════════════════════════════════════
  // Doce fichas que estaban en cero. Cada coordenada se pasó por el polígono
  // RESOLVE 2017 antes de escribir la entrada; donde la coordenada no es la que
  // publica la fuente, el comentario de la ficha dice de dónde sale. Ninguna
  // URL entró sin abrirse.

  // ── Tonlé Sap, llanura con turba (286) ────────────────────────────────────
  // Las doce chacras de la tesis tienen coordenada publicada (apéndice E):
  // 12°39'–12°41' N / 104°46'57"–104°47'45" E. Cuatro probadas, las cuatro 286.
  pantanos_tonle_sap_mekong_turba: [
    {
      practica: 'Arroz de recesión: sembrar sobre el agua que deja la crecida',
      periodo: 'En uso en las chacras de Krong Stueng Saen relevadas en las estaciones secas de 2018 y 2019; la tesis fecha el corrimiento de la siembra de octubre (2001-2010) a noviembre-diciembre (2011-2019)',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'La tesis describe un arroz que no espera al canal: se siembra al voleo, a mano, a medida que la crecida del Tonlé Sap se retira, y la planta arranca con el agua que la llanura retuvo. Las chacras más lejos del río siembran antes, porque ahí el agua baja primero. En las doce chacras de Kampong Thom que estudió, la siembra caía sobre todo en octubre entre 2001 y 2010 y se corrió a noviembre y diciembre entre 2011 y 2019, mientras la correlación entre crecida y fecha de siembra bajaba de 0,81 a 0,49; la misma tesis registra represas aguas arriba que se multiplican desde 2010 y una conectividad de la llanura reducida un 31 %. Para quien diseña en una llanura que se inunda, el calendario lo pone el agua que se va y no la que llega, y si la crecida cambia aguas arriba, el calendario cambia con ella.',
      fuentes: [
        { label: 'Universidad de Washington, tesis de maestría de M. P. Marcaida III (2020) — Rice Production in Tonle Sap Floodplains in Response to Anthropogenic Changes in Hydrology, Climate, and Agronomic Practices', url: 'https://digital.lib.washington.edu/bitstreams/bd67d9e6-9d59-485d-959b-93a2718c389f/download' },
      ],
    },
  ],

  // ── Turberas de Sumatra (280) ──────────────────────────────────────────────
  // Perigi, Pangkalan Lampam: 3°06,212' S / 105°03,751' E, publicada en el
  // artículo. Da 280. Ojo con el mismo artículo: las 3,7 t/ha son de su ensayo
  // con siembra en hileras (legowo), no del sonor, y no se le atribuyen.
  pantanos_turba_sumatra: [
    {
      practica: 'Sonor: arroz al voleo sobre la turba quemada en la seca larga',
      periodo: 'Práctica de larga data en Perigi (Ogan Komering Ilir), descripta con trabajo de campo de diciembre de 2019 a abril de 2020',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'El artículo describe el sonor como el arroz de los años de seca larga, cuando la turba está tan seca que se puede quemar: se quema la vegetación sin arar, se siembra al voleo sobre la ceniza y no se vuelve a entrar al lote hasta la cosecha, en febrero o marzo. Es una cosecha al año y rinde entre 1 y 2 t/ha. Los productores eligen quemar porque es más barato y porque ven en la ceniza un aporte de nutrientes; el mismo trabajo registra que la quema degrada la turba. Para quien diseña sobre turba, el sonor muestra la trampa completa: la ventana de siembra se abre justo cuando el suelo está más expuesto al fuego, y lo que se ahorra en trabajo se paga en un suelo que no vuelve.',
      fuentes: [
        { label: 'BIOVALENTIA 8(1), copia de CIFOR-ICRAF — Increasing rice productivity in degraded peatlands using improved planting methods and rice varieties', url: 'https://cifor-icraf.org/publications/pdf_files/articles/ABaral2206.pdf' },
      ],
    },
  ],

  // ── Negros y Panay (231) ───────────────────────────────────────────────────
  // El artículo no publica coordenada. Jayobo (Lambunao) por PhilAtlas,
  // 11,1049/122,4161: da 231. El PDF completo de la revista tiene verificación
  // anti-bot para navegadores; la ficha del repositorio de la UPLB abre siempre.
  negros_panay: [
    {
      practica: 'Correr el calendario de siembra con el clima, en las chacras suludnon de Lambunao',
      periodo: 'Cambios que los agricultores ubican desde 2003; relevado en Jayobo y publicado en 2019',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'El estudio documenta que los agricultores suludnon de Jayobo respondieron al cambio de las lluvias moviendo fechas antes que cambiando de cultivo: el arroz de secano pasó de sembrarse en marzo-abril a julio, el café de julio-agosto a agosto, la batata y la mandioca de agosto a septiembre, y las hortalizas y el maní de mayo-junio a junio. Además plantan raíces en noviembre como reserva ante El Niño y sostienen variedades propias de arroz de secano. La banana y el café entraron como cultivos de renta después de que el bunchy top arruinó el abacá, y los tifones más fuertes desde 2008 y los deslizamientos de 2007 a 2013 se llevaron matas de banana. Para quien diseña, el registro dice que la primera herramienta de adaptación es el calendario, y que una reserva de raíces sembrada antes de la seca rinde más que cualquier respuesta después.',
      fuentes: [
        { label: 'Journal of Environmental Science and Management 22(1), repositorio de la UPLB — The indigenous practices and climate change responses of Ati and Suludnon farmers in Iloilo, Philippines', url: 'https://www.ukdr.uplb.edu.ph/journal-articles/5533' },
        { label: 'JESAM, UPLB — texto completo del mismo artículo (tabla 2, cambios en el calendario de siembra)', url: 'https://ovcre.uplb.edu.ph/journals-uplb/index.php/JESAM/article/download/91/71' },
      ],
    },
  ],

  // ── Ghats del sur, bosque caducifolio (270) ────────────────────────────────
  // La nota nombra Edavani, en el panchayat de Pudur; GeoNames lo tiene como
  // «Yedavani» en 11,1722/76,565 y 11,1442/76,5831, los dos 270. Que Yedavani
  // sea Edavani es una inferencia por nombre y panchayat. Mukkali, al lado, da
  // 271: el borde está cerca.
  ghats_sur_deciduo: [
    {
      practica: 'Panjakkad y karrikkad: seis años de cultivo mezclado en el mismo claro de monte',
      periodo: 'Práctica kurumba de Attappadi, en retroceso frente al arroz y el trigo; revivida desde el programa Millet Village de 2017; reportaje de 2023',
      tipo: 'cultivo',
      vigencia: 'en_retroceso',
      detalle:
        'Mongabay India registra en Edavani una roza kurumba que no se muda cada año: se cultiva una rotación de alimentos en el mismo parche de monte durante seis años y recién después se pasa a otro, mientras el monte vuelve. El mijo africano, el mijo menor, las lentejas y los porotos se siembran juntos, y los propios agricultores dicen que es para mantener fértil el suelo. Nadie siembra antes de que el mannookkaran, el ritualista del cultivo, invoque a los ancestros, y la primera cosecha de ragi es suya, en septiembre; después siguen los demás. Para quien diseña, el dato útil es la mezcla de cereal con legumbre en el mismo hoyo de tierra y un ciclo largo en un solo lugar, que es una manera de pedirle seis años a un suelo en vez de uno.',
      fuentes: [
        { label: 'Mongabay India, Max Martin (2023) — Adivasis of Kerala\'s Attappadi hills revive millet cultivation to preserve a fading tradition', url: 'https://india.mongabay.com/2023/12/adivasis-of-keralas-attappadi-hills-revive-millet-cultivation-to-preserve-a-fading-tradition/amp/' },
      ],
    },
  ],

  // ── Decán central, Hardwickia (290) ────────────────────────────────────────
  // Mendha (Dhanora, Gadchiroli) por GeoNames, 20,2433/80,2792: da 290, igual
  // que otros tres puntos con ese nombre en el distrito.
  decan_central_hardwickia: [
    {
      practica: 'El bosque de Mendha Lekha, gobernado por la asamblea de la aldea',
      periodo: 'Protección iniciada en 1987; descripto en 2001, actualizado con una visita de octubre de 2004 y publicado por Kalpavriksh en 2009',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'El caso que publica Kalpavriksh describe una aldea de Gadchiroli donde la gram sabha, la asamblea de todos los vecinos, decide por consenso cómo se usa el bosque. Las reglas son concretas: el uso doméstico se cubre sin pagar tasas ni coimas, la única explotación comercial admitida es la de productos no madereros, nadie de afuera —tampoco el Estado— usa el bosque sin permiso de la asamblea, se patrulla, no se prenden fuegos, cada carro de leña necesita permiso y se junta sólo leña seca, y tras estudiar el efecto de la recolección se prohibió talar frutales. Entre fines de los ochenta y principios de los noventa la aldea frenó la extracción industrial de bambú y teca. Para quien diseña el manejo de un monte compartido, cada regla dice cuánto, cuándo y quién, y algunas salieron de medir el propio uso antes de prohibirlo.',
      fuentes: [
        { label: 'Kalpavriksh, Directory on Community Conserved Areas (2009) — Mendha Lekha Village', url: 'https://kalpavriksh.org/mendha-lekha-village/' },
      ],
    },
  ],

  // ── Decán norte, sal (297) ─────────────────────────────────────────────────
  // Bijepur (Bargarh) por GeoNames, 21,1892/83,4606: da 297.
  decan_norte_sal: [
    {
      practica: 'Katas: embalses de tres lados que riegan por gravedad',
      periodo: 'El Rani Sagar de Bijepur, de 1821, es el ejemplo fechado; la fuente, de 1997, describe la mayoría de los katas como abandonados',
      tipo: 'agua',
      vigencia: 'historica',
      detalle:
        'El kata que describe la nota es un terraplén de tres lados con el cuarto abierto a la escorrentía: no se excava, se levanta, y por eso el agua sale a los campos por gravedad. El Rani Sagar de Bijepur, en el viejo Sambalpur, lo hizo levantar en 1821 el zamindar gond Damodar Gadotiya, con un terraplén de un kilómetro y una cuenca de 200 ha. Lo sostenían las reglas: las fijaba la gram sabha y las hacía cumplir el gountia; el ganado no podía usar el camino del kata en el monzón; un consejo de agua soltaba el agua en proporción, primero al arroz de 90 días y después al de 110 y al de 130; cada tres o cuatro años se reparaba, el limo —karpa— se sacaba en verano como abono, y si el terraplén se rompía el gountia llamaba a toda la aldea a arreglarlo esa noche. Para quien diseña un reservorio, el orden de riego por ciclo de cultivo reparte la escasez sin pelea y el limo que colmata es abono si alguien tiene la obligación de sacarlo; la fuente dice que hoy el Rani Sagar está colmatado y con la cuenca reducida a menos de la mitad.',
      fuentes: [
        { label: 'India Environment Portal, Centre for Science and Environment (1997) — Legacy of an empire', url: 'https://indiaenvironmentportal.org.in/articles/legacy-of-an-empire' },
      ],
    },
  ],

  // ── Decán sur, bosques de los elefantes (298) ──────────────────────────────
  // La nota no da coordenada de Butani Podu ni de Bangle Podu. Tres puntos de la
  // meseta de BR Hills (11,9992/77,1389; 11,9833/77,1406; 11,9764/77,1317) dan
  // 298 los tres; los podus exactos no se pudieron ubicar.
  decan_sur_elefantes: [
    {
      practica: 'Theregubinki: el fuego bajo de los soligas en el pasto de elefante',
      periodo: 'Práctica soliga de las colinas de Biligiri Rangaswami, prohibida por el gobierno en 1976; reportaje de 2011',
      tipo: 'fuego',
      vigencia: 'historica',
      detalle:
        'Down To Earth recoge el relato de los soligas de Butani Podu y Bangle Podu: el fuego se prendía en febrero, cuando las cañas altas del pasto de elefante ya están secas pero las raíces siguen verdes. Es una quema de hojarasca que no pasa de un metro de alto y no se queda más de cinco minutos en un lugar, y se hacía antes del bittenegaali, el viento que esparce las semillas de marzo a fines de mayo. El gobierno la prohibió en 1976; la nota cuenta que la policía detuvo a 35 referentes soligas por un incendio, y que en Honnearegadde, después de una quema chica y controlada en un claro, aparecieron 17 plántulas nuevas mientras al lado sólo creció lantana. Para quien maneja pastizal con fuego, la regla está en la fecha: quemar cuando el combustible está seco y la planta viva, y antes del viento que lo volvería incendio.',
      fuentes: [
        { label: 'Down To Earth, Aparna Pallavi (2011) — Let the wind chase fire', url: 'https://www.downtoearth.org.in/environment/let-the-wind-chase-fire-33722' },
      ],
    },
  ],

  // ── Sri Lanka montano (275) ────────────────────────────────────────────────
  // El informe ubica la división Saman Eliya junto a la finca Labukele, como la
  // escribe él (p. 12). Coordenada de la finca, por un sitio turístico,
  // 6,9667/80,7167: da 275. La vigencia es la del relevamiento de 1994; no se
  // encontró una fuente más nueva para ese lugar.
  sri_lanka_montano: [
    {
      practica: 'Cercos vivos de vetiver y la tierra que vuelve a la chacra',
      periodo: 'Relevado en Saman Eliya (Kothmale) con trabajo de campo de junio a diciembre de 1994; publicado por HARTI en 2002',
      tipo: 'suelo',
      vigencia: 'en_uso',
      detalle:
        'El informe de HARTI registra que en Saman Eliya, entre 1.000 y 1.500 m y con pendientes de 40 a 60 %, casi todos los agricultores plantan vetiver —savendara— en los bordes de las parcelas, y que la tierra que el cerco retiene se vuelve a subir al lote. La medida contra la erosión más difundida eran los drenajes, y unos pocos habían levantado muros de piedra que la frenan casi del todo, aunque en esas parcelas el problema pasaba a ser el lavado del suelo. El mismo informe cita una estimación de unas 100 t por hectárea y por año perdidas bajo papa. Para quien diseña en ladera, el cerco vivo funciona como trampa de sedimento que se cosecha: la tierra atrapada vuelve a su lugar en vez de quedar como escalón muerto al pie de la parcela.',
      fuentes: [
        { label: 'HARTI, Research Study No. 108 (2002) — Some Issues Related to Sustainability of Farming Systems in the Central Highland Region of Sri Lanka', url: 'https://dl-harti.nsf.gov.lk/bitstreams/c14f2f16-a526-4444-9ec5-ac8644612b1f/download' },
      ],
    },
  ],

  // ── Tonlé Sap, bosque inundado (285) ───────────────────────────────────────
  // Kompong Phluk por Who's On First, 13,21218/103,97429: da 285. Las citas son
  // de las pp. 45-46 de la tesis (tabla 7 y el texto que la sigue).
  pantanos_tonle_sap: [
    {
      practica: 'Dejar volver el bosque inundado alrededor de las casas, en Kompong Phluk',
      periodo: 'Desde fines de la década de 1940; la comunidad pidió ampliar el bosque protegido en 1994; tesis de 2005',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'La tesis registra que en Kompong Phluk, una comuna de 434 hogares sobre el lago Tonlé Sap, a fines de los cuarenta se dejó de cultivar cerca de las casas, con apoyo del gobierno, para que el bosque inundado se regenerara, y que el motivo fue proteger las viviendas de las tormentas y el viento. En los sesenta el cultivo de poroto mung avanzó y se desmontó algo de bosque cerca de las aldeas; en 1994 la comunidad pidió ayuda para ampliar el área protegida. La vigilancia es informal: los vecinos frenan a quien viene de afuera a cortar. El bosque cercano es denso comparado con el de otras comunidades, anota la tesis, y también anota el avance continuo de agricultores de tierras altas sobre el bosque inundado. Para quien diseña en un borde de agua, el bosque es la cortina de viento de la casa, y se sostiene con un acuerdo de no cultivar una franja más que con una obra.',
      fuentes: [
        { label: 'University of Manitoba, tesis doctoral de Melissa Marschke (2005) — Livelihood in Context: Learning with Cambodian Fishers', url: 'https://mspace.lib.umanitoba.ca/bitstreams/d668294a-9819-41c9-a3ea-2648842b805d/download' },
      ],
    },
  ],

  // ── Luzón montano (240) ────────────────────────────────────────────────────
  // Maguisguis (15,2268/120,2726), Nacolcol (15,2635/120,2465) y Burgos
  // (15,2040/120,2189), por PhilAtlas: dan 240 los tres. Las chacras de la
  // Cordillera (Benguet, Mountain Province) dan 303, no esta ficha.
  luzon_montano: [
    {
      practica: 'El gasak de los aetas de Mid-Baytan: roza a mano en la cima del cerro',
      periodo: 'Relevado con entrevistas en 2016 en Maguisguis, Nacolcol y Burgos (Botolan); publicado en 2018',
      tipo: 'cultivo',
      vigencia: 'en_uso',
      detalle:
        'El trabajo registra que el 87 % de las familias aetas de esas tres aldeas tiene un gasak, una roza de entre una y 97,5 ha en lomas o planos de la cima del cerro. Se desmonta a mano, con bolo y azada, desde enero; en el lote de ñame se desmonta en diciembre y los restos se queman en marzo. El arroz de secano va en las partes de pendiente más pareja y las raíces y hortalizas entre arbustos o bajo los árboles; los hombres abren los hoyos con una caña aguzada y las mujeres echan de cinco a diez semillas en cada uno. Con las ramas y troncos muertos del desmonte se hace carbón de enero a marzo, y no se usan agroquímicos, dice el trabajo, por lo que cuestan. Para quien diseña en ladera, el gasak ordena el lote por relieve —cereal donde el terreno es parejo, raíces bajo cobertura— y le saca dos usos a lo que corta.',
      fuentes: [
        { label: 'KnE Social Sciences 3(6), IRCHE 2017 — Livelihood Resources, Practices and Values of Aetas in Mid-Baytan: Implications to Education and Community Development', url: 'https://core.ac.uk/download/417404734.pdf' },
      ],
    },
  ],

  // ── Turberas de Borneo (221) ───────────────────────────────────────────────
  // Desa Bangkau por los mojones de límite que publica el reglamento del
  // Ministerio del Interior de Indonesia (2018), p. ej. −2,63685/115,17875: da
  // 221.
  pantanos_turba_borneo: [
    {
      practica: 'Los estanques-pozo de Danau Bangkau: refugio para el pez cuando baja el pantano',
      periodo: 'Práctica heredada de generación en generación; descripta en 2012',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'El artículo describe en el pantano de Danau Bangkau, en Kalimantan del Sur, estanques —kolam sumur, estanque pozo— que sirven de parada a los peces cuando el agua del pantano baja. No se siembran alevines ni se alimenta: el pez entra solo y come lo que encuentra, y por eso no hay gasto en abono ni en remedios. Se cosecha una vez por año, siguiendo el ritmo de la migración de los peces, y es una actividad heredada. Aparte, toda la comunidad hace el Aruh Danau, una jornada colectiva para limpiar y dragar el lago y mantener estable su profundidad. Para quien diseña en un humedal que sube y baja, el estanque no tiene que criar peces: alcanza con que esté donde el pez busca agua en la bajante, con la cosecha atada al calendario del pantano.',
      fuentes: [
        { label: 'EnviroScienteae 8, Universitas Lambung Mangkurat (2012) — Potensi Sumberdaya Perikanan dan Pengelolaannya untuk Mendukung Kehidupan Sosial Ekonomi Masyarakat di Rawa Danau Bangkau', url: 'https://ppjp.ulm.ac.id/journal/index.php/es/article/download/2072/1817' },
      ],
    },
  ],

  // ── Pantanos de Sumatra (277) ──────────────────────────────────────────────
  // Rantau Baru (Pangkalan Kerinci, Pelalawan), 0,2880/101,8020: da 277.
  pantanos_sumatra: [
    {
      practica: 'El remate anual de los pesqueros de Rantau Baru, con lugar para las viudas',
      periodo: 'Regla del comité adat de la aldea, vigente durante el trabajo de campo de enero de 2020 a octubre de 2021',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'El capítulo registra que en Rantau Baru, sobre el río Kampar, el comité de derecho consuetudinario —adat— remata cada año ciertos pesqueros de la aldea. La misma regla deja a las pescadoras, sobre todo a las viudas, pescar en todos los pesqueros, y una norma no escrita prohíbe los métodos y artes que dañan el ambiente. Se pesca con trampas, redes de enmalle, espineles cortos, caña, redes de levante y atarrayas, y las capturas cambian con la estación. Para quien diseña sobre un río compartido, el acceso se puede repartir por lugar y por año, y la misma regla que asigna puede reservar un derecho para quien no puede pujar.',
      fuentes: [
        { label: 'Springer, Local Governance of Peatland Restoration in Riau (2023, acceso abierto) — Fisheries of the Rantau Baru and Kampar Rivers, Sumatra, Indonesia', url: 'https://link.springer.com/chapter/10.1007/978-981-99-0902-5_5' },
      ],
    },
  ],

  // ── Pantanos de turba de la península de Malaca (264) ─────────────────────
  // La fuente no da coordenadas. Sus aldeas jakun (RPS Runchang, Kampung
  // Sekukuh, Kampung Simpai) están en el borde del bosque: Kampung Simpai según
  // GeoNames, 3,2272/103,2167, da 265. La práctica no ocurre en la aldea sino
  // adentro del South-East Pahang Peat Swamp Forest, que la fuente nombra; su
  // interior, 3,05/103,35, da 264. Se carga en la ficha del bosque donde se
  // corta el ratán, no en la de las casas.
  pantanos_turba_malaca: [
    {
      practica: 'El ratán por turnos y el tuba una vez al año de los jakun de Pekan',
      periodo: 'Costumbre registrada con aldeas jakun del distrito de Pekan, Pahang, en un proyecto de 2005 publicado en 2019',
      tipo: 'recoleccion',
      vigencia: 'en_uso',
      detalle:
        'El artículo registra que los jakun que viven al borde del bosque pantanoso de turba del sudeste de Pahang cortan el ratán en distintos lugares por turnos, y dejan en cada mancha bastantes tallos enteros para que rebroten antes de seguir. La misma costumbre regulaba la pesca con tuba, un veneno vegetal: se usaba una vez al año y sólo en los arroyos chicos, para no dejar sin peces a las aldeas de aguas abajo. Las quejas que recoge son contra los venenos químicos de gente de afuera, que mataron peces por semanas, y contra la tala de los árboles grandes que sostienen al ratán. Para quien diseña sobre una turbera con vecinos, la cosecha se reparte en el espacio y en el año, y el límite se pone pensando en quien está río abajo.',
      fuentes: [
        { label: 'Journal of Tropical Forest Science 31(3), FRIM (2019) — Kamal-Solhaimi y Lim, Forest Reserve as an Inclusive or Exclusive Space? Engaging Orang Asli as Stakeholder in Protected Area Management', url: 'https://jtfs.frim.gov.my/jtfs/article/download/196/133/280' },
      ],
    },
  ],

  // ── Bosque deciduo de tierras bajas del Chao Phraya (225) ─────────────────
  // Ban Rai Pa, Huai Khayeng, Thong Pha Phum, Kanchanaburi. La fuente no da
  // coordenadas; GeoNames tiene Ban Rai Pa en Huai Khayeng (14,5731/98,5939),
  // con su escuela y su templo al lado, y da 225. Es el pueblo que el artículo
  // describe a unos 35 km de Thong Pha Phum, sobre la meseta del Tenasserim.
  chao_phraya_deciduo: [
    {
      practica: 'La roza karen de siete a diez años sobre bambusal en Ban Rai Pa',
      periodo: 'Sistema de los abuelos, registrado en entrevistas de diciembre de 2015 a febrero de 2016, cuando ya no se podía sostener completo',
      tipo: 'cultivo',
      vigencia: 'en_retroceso',
      detalle:
        'El artículo registra que los karen pwo de Ban Rai Pa abrían la chacra en bambusal o en una roza vieja ya rebrotada, la quemaban y sembraban arroz de secano al empezar las lluvias, y no volvían a ese lote hasta que pasaban unos siete a diez años —un vecino dice que más de diez— para que el suelo recuperara la fertilidad. Cada familia trabajaba no más de unos 10 rai con su propia mano de obra y comía lo que sembraba. La misma regla de medida rige el monte: los brotes de bambú muy chicos o muy grandes no se cortan, hay un período fijo para cortarlos, y no se cazan cálaos ni gibones. La ley del parque nacional ya no deja rotar así, y parte del pueblo pasó al maíz forrajero, el caucho y la palma aceitera. Para quien diseña sobre una ladera de bosque seco, el descanso largo es lo que hace la fertilidad, y achicar la chacra o acortar la vuelta la consume.',
      fuentes: [
        { label: 'Journal of Humanities and Social Sciences, Thaksin University 11(2) (2016) — Chaichana y Udomsap, «Lue Ka Wo»: el modo de vida de los karen pwo de Ban Rai Pa, Huai Khayeng, Thong Pha Phum, Kanchanaburi (en tailandés)', url: 'https://so02.tci-thaijo.org/index.php/HUSOTSU/article/download/167670/120808/' },
      ],
    },
  ],
};

/** Las prácticas de una ficha, o `[]`. Nunca `undefined`: el llamador no debería
 *  tener que distinguir "ficha sin prácticas cargadas" de "ficha inexistente". */
export function practicasDeFicha(fichaId: string): PracticaHistorica[] {
  return PRACTICAS_POR_FICHA[fichaId] ?? [];
}

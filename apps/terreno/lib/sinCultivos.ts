/**
 * Por qué estas ecorregiones no llevan lista de cultivos.
 *
 * Son las 98 fichas regionales que no declaran `cultivos`, y hasta el
 * 22/11/2026 la ausencia tenía una sola lectura en todo el programa: «todavía
 * no está curada». De ahí salían dos afirmaciones falsas en lugares distintos.
 * El bloque «en esta ecorregión» ofrecía el catálogo por clase Köppen con el
 * aviso de que faltaba curar y que preguntara en la zona; y el balance hídrico
 * del calendario ofrecía `CULTIVOS_KC` —diez del Cono Sur: soja, girasol,
 * olivo, alfalfa— sin ningún cartel. En un manglar del Caribe, en el Rub
 * al-Jali o en el desierto polar de Ellesmere la app calculaba cuánta agua le
 * falta al olivo en la planicie de marea, y después invitaba a verificarlo con
 * quien cultive ahí, donde no cultiva nadie.
 *
 * Lo que vuelve el error evitable es que las fichas ya lo sabían por otra vía:
 * veintidós de las veintinueve que había al principio declaran en `aptitud`
 * deltas de −30 a −40 en huerta, frutales, pasturas y forestal, y +25 o +30 en
 * reserva. La aptitud decía «acá no se produce» mientras el calendario ofrecía
 * tomate.
 *
 * ## Por qué vive acá y no en los catálogos
 *
 * Por lo mismo que `practicasHistoricas.ts`: los catálogos regionales son
 * archivos generados desde la investigación, y lo que se escriba ahí a mano se
 * pierde en el próximo montaje. Esto es una capa editorial que ningún montaje
 * pisa, y la inyecta `fichaPorId`, que es el único embudo por el que pasan las
 * tres vías de resolución del bioma.
 *
 * Tenerlas todas en un archivo tiene además una ventaja que la dispersión en
 * ocho catálogos no daba: **esta lista es el inventario del pendiente.** Las
 * entradas con motivo `sin_curar` son, literalmente, lo que falta curar, y se
 * leen de un vistazo en vez de salir de una consulta al catálogo entero.
 *
 * Nacieron tres el 22/11/2026 y las tres se curaron el mismo día. Dos eran el
 * Decán —norte y sur— y la tercera Galápagos, y se curaron con estadística
 * oficial de superficie sembrada: los planes de contingencia agrícola de
 * distrito del ICAR-CRIDA para la India y el boletín zonal del MAG-SIPA para
 * Ecuador. De dónde salió cada número, y cuáles cultivos quedaron afuera porque
 * `lib/especies.ts` todavía no los tiene —el ragi y el urad entre ellos—, está
 * en `_research/CULTIVOS_SIN_CURAR.md`.
 *
 * **Hoy hay sesenta y cinco esperando**: cincuenta y cinco de Indomalaya y
 * de los dos bloques de cobertura que la completaron, más las diez del lote
 * que cerró el bioma 2 el 19/12/2026. Las primeras son de Indomalaya y de los dos
 * bloques de cobertura que la completaron. Quince entraron el 14/12/2026 con
 * Indochina —eran dieciséis, y `indochina_sureste_siempreverde_seco` se curó el
 * 15/12/2026— y cuarenta el 15/12/2026 con el resto del reino. Ahí está el otro
 * uso del motivo, el que el test siempre anticipó: una ecorregión nueva sin
 * lista entra por acá, la cuenta sube, y subir obliga a declararlo a mano en vez
 * de dejar que pase de largo. Esos bloques escribieron la descripción del
 * territorio —vegetación, fauna, suelos, especies nativas— y no la estadística
 * de superficie sembrada, que es otro relevamiento. Para las de Indochina se
 * intentó y la fuente no alcanzó: qué se probó y qué falta está en
 * `_research/CULTIVOS_SIN_CURAR.md`. Los cuatro manglares de esos bloques no
 * están con `sin_curar` sino con el `no_corresponde` que comparten los otros
 * ocho, porque en una planicie de marea la lista no falta: no corresponde. Y
 * tampoco el Rann de Kutch ni las islas de coral del mar de China Meridional,
 * por la misma razón con otro sustrato.
 *
 * ## Cómo se escribe una entrada
 *
 * El motivo no se deduce de la aptitud ni del clima. Un delta muy negativo
 * dice «este uso rinde mal acá», que no es lo mismo que «la pregunta agrícola
 * no corresponde acá»: el Decán sur tenía −10 en huerta con agricultura plena,
 * y Galápagos −15 porque la zona alta sí produce y lo que limita es la
 * bioseguridad. Las dos entraron como `sin_curar` justamente por eso, y por eso
 * las dos terminaron con lista curada en vez de con declaración.
 *
 * Y el `detalle` se apoya en lo que la ficha ya tiene escrito y citado en
 * `resumen`, en `suelos` o en las razones de su `aptitud`. No hay afirmación
 * nueva en este archivo: hay una afirmación que estaba en prosa y ahora el
 * programa la puede leer.
 *
 * Lo que esto **no** hace es sacarle la herramienta al usuario. El borde de un
 * polígono de RESOLVE no es el borde de un sistema productivo —es el mismo
 * motivo por el que existe `tambienPorClima`—, y varias de estas ecorregiones
 * tienen adentro, en una fracción chica de su superficie, el lugar donde sí se
 * cultiva: los oasis del desierto líbico y la pradera de ceniza de las
 * Aleutianas. La lista genérica se sigue ofreciendo;
 * lo que cambia es que ahora dice de dónde salió y el detalle nombra la
 * excepción cuando la ficha la tiene documentada.
 */

import type { SinCultivos } from './biomaTipos';

/** Repetido en los dieciocho manglares, que comparten exactamente el
 *  argumento. Eran doce hasta el 18/12/2026, cuando entraron los cinco
 *  africanos y el de Nueva Guinea y el bioma 14 quedo completo. */
const MANGLAR: SinCultivos = {
  motivo: 'no_corresponde',
  detalle: 'Es planicie intermareal: lodo salino y anóxico que la marea inunda y drena todos los días. Lo que la ficha registra no es que rinda poco, es que la obra agrícola mata el bosque: abrir drenajes, rellenar, compactar o cortar el flujo de mareas causa acidificación, subsidencia y mortalidad, con los árboles en pie. Lo que se produce acá es pesca y marisco, y depende de que el manglar siga funcionando.',
  uso: null,
};

/** Repetido en las cincuenta y cinco de los bloques de cobertura de
 *  Indomalaya, del 14 y el 15/12/2026, que comparten exactamente el argumento:
 *  la ficha describe el territorio y la estadística de superficie sembrada del
 *  polígono no se relevó. El detalle no nombra el lugar porque no hay nada del
 *  lugar que decir todavía: lo que hay que decir es que la lista que se está
 *  ofreciendo es la gruesa y de dónde sale. */
const COBERTURA_POR_CURAR: SinCultivos = {
  motivo: 'sin_curar',
  detalle: 'Esta ecorregión entró con un bloque de cobertura de Indomalaya, que escribió la descripción del territorio y no la lista de cultivos: no se relevó estadística de superficie sembrada para este polígono. La lista que se ofrece mientras tanto sale del catálogo por clase climática, que es más gruesa y no distingue una ecorregión de su vecina, así que conviene contrastarla con lo que se siembre en la zona.',
  uso: null,
};

/** Repetido en las diez del lote que cerro el bioma 2 el 19/12/2026, que
 *  comparten exactamente el argumento. Y acá la distinción entre `sin_curar` y
 *  `no_corresponde` importa más que en otros lotes: en las diez hay
 *  agricultura real y la fuente la nombra, en casi todas, entre las causas de
 *  que el bosque ya no esté -roza y quema, caña de azúcar, arrozal, pastura
 *  quemada-. La ausencia de lista acá no dice que no se cultive: dice que no se
 *  relevó qué. */
const BOSQUE_SECO_POR_CURAR: SinCultivos = {
  motivo: 'sin_curar',
  detalle: 'Esta ecorregión entró con el lote que cerró el bioma de bosque seco tropical, que relevó la descripción del territorio y la física por punto -lluvia, temperatura, altura y suelo- y no la estadística de superficie sembrada del polígono. Acá se cultiva: la propia fuente de la ecorregión nombra la agricultura entre las causas de la pérdida de bosque. Lo que falta es saber qué, y la lista que se ofrece mientras tanto sale del catálogo por clase climática, que es más gruesa y no distingue una ecorregión de su vecina, así que conviene contrastarla con lo que se siembre en la zona.',
  uso: null,
};

export const SIN_CULTIVOS: Record<string, SinCultivos> = {
  // ─── Manglares (18) ─────────────────────────────────────────────────────────
  manglares_africa_central: MANGLAR,
  manglares_africa_oriental: MANGLAR,
  manglares_guineanos: MANGLAR,
  manglares_madagascar: MANGLAR,
  manglares_africa_austral: MANGLAR,
  manglares_nueva_guinea: MANGLAR,
  manglares_antillanos: MANGLAR,
  manglares_centroamericanos: MANGLAR,
  manglares_mexico: MANGLAR,
  manglares_amazon_orinoco_caribe_sur: MANGLAR,
  manglares_atlantico_sur_brasil: MANGLAR,
  manglares_indochina: MANGLAR,
  manglares_costa_myanmar: MANGLAR,
  manglares_godavari_krishna: MANGLAR,
  manglares_plataforma_sonda: MANGLAR,
  manglares_pacifico_suramericano: MANGLAR,
  // ─── Bosque seco tropical, el lote que cerro el bioma 2 (10) ────────────────
  cabo_verde_bosque_seco: BOSQUE_SECO_POR_CURAR,
  madagascar_bosque_seco_caducifolio: BOSQUE_SECO_POR_CURAR,
  zambeziano_bosque_seco_siempreverde: BOSQUE_SECO_POR_CURAR,
  sondas_menores_caducifolio: BOSQUE_SECO_POR_CURAR,
  nueva_caledonia_bosque_seco: BOSQUE_SECO_POR_CURAR,
  sumba_caducifolio: BOSQUE_SECO_POR_CURAR,
  timor_wetar_caducifolio: BOSQUE_SECO_POR_CURAR,
  fiji_bosque_seco: BOSQUE_SECO_POR_CURAR,
  marianas_bosque_seco: BOSQUE_SECO_POR_CURAR,
  yap_bosque_seco: BOSQUE_SECO_POR_CURAR,
  golfo_persico_mangle: {
    motivo: 'no_corresponde',
    detalle: 'Es manglar de hara en parches finos y aislados, no un cinturón: cada uno depende de un aporte local de agua dulce o de un canal de marea concreto, así que cualquier obra que lo toque lo deja sin la entrada de la que vive. Lo que se produce acá es pesca.',
    uso: null,
  },
  mar_rojo_mangle: {
    motivo: 'no_corresponde',
    detalle: 'Es el sistema más extremo donde el manglar todavía funciona: crece sin ningún aporte de río, en uno de los mares más salinos del planeta. No hay agua dulce que haga agricultura posible, y es justamente la falta de aporte fluvial lo que define la ecorregión.',
    uso: null,
  },

  // ─── Ártico y desierto polar (4) ────────────────────────────────────────────
  alto_artico_desierto_polar: {
    motivo: 'no_corresponde',
    detalle: 'Desierto polar: menos de 150 mm al año, cobertura vegetal por debajo del 20 % en buena parte y meses enteros sin sol. Los criosoles casi no tienen horizonte orgánico y la formación de suelo es tan lenta que la huella de un vehículo queda marcada durante décadas. Lo único que concentra vida son los oasis térmicos de fondo de fiordo, y son puntos, no superficie de cultivo.',
    uso: null,
  },
  tundra_artica_canadiense: {
    motivo: 'no_corresponde',
    detalle: 'La temporada de crecimiento es de seis a diez semanas y todo ocurre a la vez. Sobre permafrost continuo la capa activa rara vez pasa los 80 cm, el agua no percola y el drenaje es lateral sobre el hielo; cualquier perturbación de la cubierta vegetal profundiza el deshielo y es difícil de revertir. Lo que se produce acá es caza, pesca y pastoreo de caribú.',
    uso: null,
  },
  montana_artica_baffin_torngat: {
    motivo: 'no_corresponde',
    detalle: 'Fiordos profundos, paredes de mil metros, campos de hielo y glaciares de valle: la vegetación ocupa apenas los bolsones protegidos. No hay superficie continua con suelo y estación de crecimiento a la vez.',
    uso: null,
  },
  alaska_tundra_hielo_beringia: {
    motivo: 'no_corresponde',
    detalle: 'Permafrost con una capa activa de treinta a sesenta centímetros, revuelta por crioturbación, y lo que falta no es nutriente sino temperatura para liberarlo; la huella de un vehículo en verano rompe el aislante y se vuelve un canal que sigue ensanchándose por décadas. La excepción está dentro del mismo polígono y la ficha la nombra: en las Aleutianas no hay permafrost sino ceniza volcánica, y ahí sí hay pradera productiva.',
    uso: null,
  },

  // ─── Desierto hiperárido y costra salina (7) ────────────────────────────────
  nefud_rub_al_khali: {
    motivo: 'no_corresponde',
    detalle: 'No es un desierto con poca agua: es arena móvil sin freática accesible ni asentamiento permanente, y el arenal continuo más grande del mundo. Lo que hay se hace en el corredor interdunar y de paso, no en un predio. Sobre duna viva no se planta: se fija, y eso es obra y no producción.',
    uso: null,
  },
  sahara_occidental_erg: {
    motivo: 'no_corresponde',
    detalle: 'Menos de 50 mm al año y años enteros sin lluvia registrada, entre el Gran Erg Occidental, el Oriental y las llanuras de reg. No hay régimen de lluvia que sostenga un ciclo de cultivo a secano ni freática somera que lo reemplace.',
    uso: null,
  },
  sahara_oriental: {
    motivo: 'no_corresponde',
    detalle: 'Es el sector más seco del Sahara. Donde sí se cultiva —y hace milenios— es en las depresiones que perforan la meseta calcárea: Siwa, Bahariya, Farafra, Dajla y Jarga, que viven del mayor acuífero fósil del mundo. Son oasis: puntos sobre el polígono, y el agua que usan no se repone. Dar la ecorregión por cultivable sería extender el oasis a todo el desierto que lo rodea.',
    uso: null,
  },
  chotts_sebkhas: {
    motivo: 'no_corresponde',
    detalle: 'Son las depresiones cerradas donde termina todo el drenaje de la región, y con él la sal. La costra del chott no es pastizal inundable: es sal, lo que crece son halófitas que el ganado apenas toca, y el pisoteo del borde húmedo rompe la costra y activa la deflación. Con freática salina somera el árbol se cierra por sodio antes que por sequía.',
    uso: null,
  },

  rann_kutch: {
    motivo: 'no_corresponde',
    detalle: 'Es barro salino que el monzón inunda de julio a septiembre con medio metro de agua y que después se seca con una de las evaporaciones más altas de la región, dejando la sal arriba. Lo único sin sal son los bet, islotes de arena de 2 a 3 m sobre la crecida. Los usos que registra la fuente son la extracción de sal, el pastoreo y el carbón, no el cultivo.',
    uso: null,
  },
  halofitas_africa_oriental: {
    motivo: 'no_corresponde',
    detalle: 'Son catorce lagos sódicos del Rift, con agua de pH 9 a 10 que llega a 41 °C cerca de las surgencias minerales y fuentes termales que entran entre 36 y 40 °C. No es un pastizal con sal encima: la productividad está en la cianobacteria del agua cáustica, y esa agua no riega nada. Que llueva bien no cambia el caso, y acá llueve bien en cuatro de los seis puntos medidos —de 775 a 1.275 mm—: lo que cierra el uso agrícola es el sodio. El predio con huerta posible de esta zona está en la ladera de arriba, fuera del polígono.',
    uso: null,
  },
  etosha_halofitas: {
    motivo: 'no_corresponde',
    detalle: 'La fuente lo resume en que la vegetación es escasa, y lo que domina el pan no es una planta sino un conjunto de crustáceos que completan su ciclo en el agua temporaria. El suelo medido del borde es calcáreo —Calcisoles hasta el 54 %— y el del centro ni siquiera se clasifica. Al caso biofísico se le suma uno legal que lo decide solo: el pan está entero dentro del Parque Nacional de Etosha.',
    uso: null,
  },

  // ─── Turberas (2) ───────────────────────────────────────────────────────────
  pantanos_turba_borneo: {
    motivo: 'no_corresponde',
    detalle: 'La turba puede pasar de 20 m de espesor y el cultivo convencional pide bajar la napa, que es lo único que no se puede hacer acá: airear turba la oxida. Está medido en plantaciones drenadas del Sudeste Asiático —142 cm de hundimiento en los primeros cinco años y unos 5 cm por año después, con el 92 % del acumulado por oxidación a los dieciocho años—, y es el mecanismo que ya quemó y drenó la mayor parte de la ecorregión.',
    uso: null,
  },
  pantanos_turba_malaca: {
    motivo: 'no_corresponde',
    detalle: 'Misma razón que en Borneo y una más propia de acá: además de que drenar oxida la turba —142 cm de hundimiento en cinco años—, debajo del perfil hay material sulfídico. Casi todos los remanentes ya están talados o degradados.',
    uso: null,
  },

  // ─── Sin suelo donde ponerlo (3) ────────────────────────────────────────────
  pantepui_guayana_alta: {
    motivo: 'no_corresponde',
    detalle: 'Mesetas de arenisca aisladas: casi no hay suelo, y el que hay es ácido y extremadamente pobre, con crecimiento lentísimo y el endemismo por tepuy más alto del planeta. La agricultura de los tepuyes está en las tierras bajas del pie, no arriba, y la vegetación de cumbre no rebrota como una pastura.',
    uso: null,
  },
  campos_rupestres: {
    motivo: 'no_corresponde',
    detalle: 'Suelo somero, arenoso y oligotrófico sobre afloramiento rocoso: no hay perfil donde poner una huerta. Cada afloramiento tiene su propia flora endémica, y lo que corresponde acá es no usar.',
    uso: null,
  },
  campinaranas_aguas_negras: {
    motivo: 'no_corresponde',
    detalle: 'Arena blanca ácida sin reserva de nutrientes ni capacidad de retener agua, a menudo encharcada. El espodosol es oligotrófico y producir exige traer todo de afuera, todos los años; extraer madera descapitaliza el suelo en vez de aprovecharlo, porque el sistema tarda décadas en volver.',
    uso: null,
  },

  // ─── Islas oceánicas protegidas o sin suelo (4) ─────────────────────────────
  revillagigedo_ecosistemas_insulares: {
    motivo: 'no_corresponde',
    detalle: 'El archipiélago está deshabitado y protegido, y es el corazón terrestre de la reserva marina más grande de México: su valor depende de que las islas sigan sin uso. No hay agua dulce permanente, el suelo volcánico es somero, y cada insumo que llega a la isla es una vía de entrada de especies invasoras — el ganado introducido ya fue el daño principal, con las ovejas de Socorro erradicadas después de décadas de erosión.',
    uso: null,
  },
  isla_malpelo_xerica: {
    motivo: 'no_corresponde',
    detalle: 'No hay suelo: detritos y guano en fisuras de roca volcánica, sin agua dulce, en un santuario marino deshabitado. El valor de Malpelo está en las aves marinas y en el mar que la rodea.',
    uso: null,
  },
  islas_desventuradas: {
    motivo: 'no_corresponde',
    detalle: 'Islotes hiperaislados e hiperáridos, San Félix y San Ambrosio, sin agua dulce permanente: no hay de dónde regar. El guano de las aves es el único aporte de nutrientes y depende de que no se las moleste, y la flora endémica terrestre es mínima.',
    uso: null,
  },

  mar_china_islas: {
    motivo: 'no_corresponde',
    detalle: 'Islotes de coral y bancos de arena de menos de 5 m de altura: la isla más grande de las Spratly tiene menos de medio kilómetro cuadrado. La fuente dice de Pratas que es toda arena, sin suelo, y que muchas islitas no tienen vegetación porque no tienen suelo. Su valor está en las tortugas y las aves marinas que anidan ahí.',
    uso: null,
  },

  // ─── Pastoril, no agrícola (4) ──────────────────────────────────────────────
  kalahari_xerica: {
    motivo: 'otro_uso',
    detalle: 'La FAO la describe como un área muy importante de producción ganadera extensiva y publica su capacidad de carga —30 a 40 hectáreas por unidad de ganado mayor—, mientras que ninguna de las fuentes relevadas documenta agricultura en el polígono. Llueven de 238 a 450 mm según se esté al suroeste o al noreste, con la lluvia descrita como notablemente parchada, y hay media mensual del mínimo diario bajo cero en ocho de los nueve puntos medidos. El agua subterránea existe y es lo que permitió el poblamiento permanente, pero su salinidad decide dónde se puede: hay unos 2.000 km² sin agua potable de perforación. Acá la pregunta no es qué plantar sino con qué carga, y antes de eso, qué sale del pozo.',
    uso: 'pastoril extensivo',
  },
  pilbara_matorral: {
    motivo: 'otro_uso',
    detalle: 'El 58 % de lo relevado son 44 estaciones ganaderas: es un sistema pastoril con siglo y medio de manejo documentado, no un desierto vacío. Llueven menos de 450 mm y caen casi todos entre diciembre y marzo, en tormenta o ciclón, sobre suelos pedregosos muy someros o arenas profundas. La lista que le corresponde a esta ecorregión es de forraje, no de hortaliza.',
    uso: 'pastoril extensivo',
  },
  mulga_australia_occidental: {
    motivo: 'otro_uso',
    detalle: 'Llueven 190 a 240 mm y la razón que da la fuente para que quede tanta superficie intacta no es la conservación sino la aridez: la lluvia variable y la falta de agua subterránea confiable frenaron la agricultura. Los suelos son «mainly shallow, sandy and infertile» sobre un hardpan silíceo. Lo que hubo entre 1992 y 2001 fue conversión a uso pastoril con degradación severa, así que acá la pregunta no es qué plantar sino con qué carga.',
    uso: 'pastoril extensivo',
  },
  makgadikgadi_halofitas: {
    motivo: 'otro_uso',
    detalle: 'En los pans la medición encuentra la sal y es dominante —Solonchaks al 31 % en el centro y al 29 en Ntwetwe—, y con doce metros de desnivel en 357 km de ancho no hay salida de drenaje: el agua de lavado no se va a ninguna parte y la sal vuelve arriba al evaporarse. Lo que la fuente sí documenta son los pastizales salinos del entorno, que es donde entra el ganado y de donde las cercas de cordón veterinario lo separan. Acá la pregunta no es qué plantar sino dónde se concentra el animal cuando el pan se seca, y eso lo deciden los dos lugares donde el agua permanece: el lago Xau y el río Boteti, los dos con sobrepastoreo documentado.',
    uso: 'pastoril extensivo',
  },

  // ─── Falta la lista, y nada más (55) ──────────────────────────────────────
  // Quince de Indochina del 14/12/2026. Curar una la saca de acá y le pone
  // `cultivos` en el catálogo; el test de arriba cuenta las que quedan.
  cardamomo_camboya: COBERTURA_POR_CURAR,
  chin_arakan_montano: COBERTURA_POR_CURAR,
  kayah_karen_montano: COBERTURA_POR_CURAR,
  luang_prabang_montano: COBERTURA_POR_CURAR,
  myanmar_costero: COBERTURA_POR_CURAR,
  annamitas_norte: COBERTURA_POR_CURAR,
  indochina_norte_subtropical: COBERTURA_POR_CURAR,
  khorat_norte_deciduo: COBERTURA_POR_CURAR,
  tailandia_laos_deciduo: COBERTURA_POR_CURAR,
  triangulo_norte_subtropical: COBERTURA_POR_CURAR,
  vietnam_norte_bajo: COBERTURA_POR_CURAR,
  annamitas_sur_montano: COBERTURA_POR_CURAR,
  tenasserim_tailandia_sur: COBERTURA_POR_CURAR,
  indochina_central_seco: COBERTURA_POR_CURAR,
  vietnam_sur_seco: COBERTURA_POR_CURAR,
  // Cuarenta del 15/12/2026, el resto de Indomalaya.
  andaman_selvas: COBERTURA_POR_CURAR,
  nicobar_selvas: COBERTURA_POR_CURAR,
  decan_este_humedo: COBERTURA_POR_CURAR,
  costa_malabar_humedo: COBERTURA_POR_CURAR,
  maldivas_laquedivas_chagos: COBERTURA_POR_CURAR,
  odisha_semisiempreverde: COBERTURA_POR_CURAR,
  chota_nagpur_seco: COBERTURA_POR_CURAR,
  decan_este_siempreverde_seco: COBERTURA_POR_CURAR,
  kathiawar_gir_seco: COBERTURA_POR_CURAR,
  narmada_seco: COBERTURA_POR_CURAR,
  aravalli_matorral_espinoso: COBERTURA_POR_CURAR,
  desierto_valle_indo: COBERTURA_POR_CURAR,
  desierto_thar: COBERTURA_POR_CURAR,
  himalaya_subtropical_latifoliado: COBERTURA_POR_CURAR,
  meghalaya_subtropical: COBERTURA_POR_CURAR,
  mizoram_manipur_kachin: COBERTURA_POR_CURAR,
  himalaya_pinar_subtropical: COBERTURA_POR_CURAR,
  pinar_noreste_india_myanmar: COBERTURA_POR_CURAR,
  himalaya_este_latifoliado: COBERTURA_POR_CURAR,
  triangulo_norte_templado: COBERTURA_POR_CURAR,
  himalaya_oeste_latifoliado: COBERTURA_POR_CURAR,
  himalaya_este_subalpino: COBERTURA_POR_CURAR,
  himalaya_oeste_subalpino: COBERTURA_POR_CURAR,
  terai_duar: COBERTURA_POR_CURAR,
  jiangnan_siempreverde: COBERTURA_POR_CURAR,
  hainan_monzonico: COBERTURA_POR_CURAR,
  sur_china_vietnam_subtropical: COBERTURA_POR_CURAR,
  taiwan_subtropical: COBERTURA_POR_CURAR,
  taiwan_sur_monzonico: COBERTURA_POR_CURAR,
  nansei_islas: COBERTURA_POR_CURAR,
  malasia_peninsular_montano: COBERTURA_POR_CURAR,
  malasia_peninsular_selvas: COBERTURA_POR_CURAR,
  borneo_tierras_bajas: COBERTURA_POR_CURAR,
  borneo_montano: COBERTURA_POR_CURAR,
  sundaland_kerangas: COBERTURA_POR_CURAR,
  kinabalu_alpino: COBERTURA_POR_CURAR,
  mentawai_selvas: COBERTURA_POR_CURAR,
  christmas_cocos: COBERTURA_POR_CURAR,
  palawan_selvas: COBERTURA_POR_CURAR,
  sulu_selvas: COBERTURA_POR_CURAR,
  // Acá estuvo también `indochina_sureste_siempreverde_seco`, hasta el
  // 15/12/2026: se curó con el anuario de Binh Phuoc, y la lista dice de qué
  // parte del polígono es.
  // ─── África tropical y austral (1) ──────────────────────────────────────────
  // El bushveld central es el primer caso del reino, y no es el pendiente de
  // siempre: acá hay agricultura documentada y de las buenas —la arcilla
  // vértica de los Springbok Flats, que la fuente llama ideal para cultivo— y
  // lo que falta es qué se siembra sobre ella. La ficha sí tiene el otro uso
  // documentado, que es doble, así que el motivo no es `otro_uso`: sería
  // decirle al usuario que la pregunta agrícola no corresponde, y corresponde.
  bushveld_central: {
    motivo: 'sin_curar',
    detalle: 'El uso dominante publicado de esta ecorregión es doble y no es de cultivos: la cría de fauna silvestre y la de ganado son las prácticas principales de uso del suelo en Limpopo. Pero cultivo hay, y sobre el mejor suelo: en los Springbok Flats el avance de la agricultura es la amenaza principal de la ecorregión, justamente porque esa arcilla vértica derivada de basalto es ideal para cultivo. Lo que falta es la lista, porque ninguna de las fuentes leídas nombra qué especies se siembran ahí. Cuidado con la lista gruesa que se ofrece mientras tanto: esta ecorregión tiene dos suelos opuestos —ese vertisol fértil y el arenal ácido e infértil de Nylsvley, con 85 % de arena y pH 5,2— y ningún catálogo por clima distingue en cuál de los dos está el predio.',
    uso: null,
  },

  // Acá estuvieron antes `decan_norte_sal`, `decan_sur_elefantes` y
  // `galapagos_matorral_xerico`, que eran otro tipo de pendiente: había
  // agricultura documentada y la ficha no decía cuál. Las tres tienen su lista
  // desde el 22/11/2026 y por eso salieron de acá.
};

/**
 * La razón declarada de que esta ficha no lleve cultivos, si la hay.
 *
 * La inyecta `fichaPorId`, no los catálogos: ver la nota de arriba.
 */
export function sinCultivosDeFicha(id: string): SinCultivos | undefined {
  return SIN_CULTIVOS[id];
}

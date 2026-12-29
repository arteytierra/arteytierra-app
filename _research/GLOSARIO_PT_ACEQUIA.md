# Glosario portugués de acequia

Las palabras que se eligieron para traducir acequia al portugués de Brasil
(tratamiento «você»). Se cerró el 28/12/2026, junto con la traducción.

**No lo leyó todavía nadie del oficio que hable portugués.** Si hay una sola cosa
para revisar antes de mostrarle la app a un cliente brasileño es esta lista, no
las 92.000 palabras: cada término se usó siempre igual, así que corregirlo acá y
en `apps/terreno/lib/textos/pt.ts` lo corrige en todas las pantallas.

No se traducen los rumbos (N, NNE, E, SO), las citas, los nombres de las fuentes,
los binomios ni los nombres de plan (Semilla, Personal, Profesional, Estudio).
La marca va pelada y en minúscula: «acequia calcula», nunca «o acequia» ni «pela
acequia».

## El predio y el terreno

| castellano | portugués |
|---|---|
| predio | propriedade |
| mojones | marcos |
| sitio (de una represa, de una obra) | local |
| loma | colina; espigão (para un camino) |
| ladera | encosta |
| cresta | crista |
| silla de montar | sela |
| vaguada | talvegue |
| divisoria | divisor de águas |
| cuenca / microcuencas | bacia / microbacias |
| pendiente | declividade / declive |
| desnivel | desnível |
| curva de nivel | curva de nível |
| altura (s.n.m.) | altitude |
| cárcava | voçoroca |
| línea clave | linha-chave |
| UTM «Zona» / «Este» | «Fuso» / «Leste» |

## Agua

| castellano | portugués |
|---|---|
| vertiente (manantial) | mina de água / nascente |
| vertientes (drenajes) | linhas de drenagem |
| cauce | curso de água; canal (en una obra) |
| arroyo | córrego |
| napa | lençol freático |
| escorrentía, escurrimiento | escoamento |
| anegamiento | encharcamento / alagamento |
| caudal | vazão |
| crecida de diseño | cheia de projeto |
| tormenta de diseño | chuva de projeto |
| tormenta (el fenómeno) | tempestade |
| racha seca | estiagem |
| espejo de agua | espelho de água |
| pelo de agua | nível / lâmina de água |
| embalse, reservorio, vaso (de la represa) | reservatório |
| aguada | aguada |
| tajamar | açude |
| jagüel | cacimba |
| tanques | caixas |
| cosecha de agua | captação de água |
| techo (de captación) | telhado |
| bebedero | bebedouro |
| perforación | perfuração |
| canilla | torneira |
| molino (el que saca agua) | cata-vento |
| riego / turno de riego | irrigação / turno de rega |
| goteo / goteo enterrado | gotejamento / gotejamento subsuperficial |
| lámina neta / bruta | lâmina líquida / bruta |
| cloacas | esgoto |

## Obra

| castellano | portugués |
|---|---|
| represa | barragem |
| muro | barramento |
| corona | crista |
| estribo | ombreira |
| talud | talude |
| revancha | borda livre |
| terraplén | aterro |
| préstamo | empréstimo |
| vertedero | vertedouro |
| derrame, vertido | vertimento |
| zanja de anclaje | trincheira |
| núcleo / espaldones | núcleo / espaldares |
| filtración | percolação |
| asentamiento / sobrealto | recalque / sobrealtura |
| topadora / rodillo | trator de esteira / rolo |
| zanja | vala |
| camellón | camalhão |
| cauce empastado (de salida) | canal vegetado (escoadouro) |
| empastar un cauce | plantar grama |
| alcantarilla | bueiro |
| cortafuego | aceiro |
| cortina rompevientos | quebra-vento |
| servidumbre | servidão |
| caño | tubulação / cano |
| ventosa | ventosa |
| alero | beiral |
| celosía / parasol en cuadrícula | brise de lâminas / brise em grelha |
| manga (de corrales) | brete |
| aislación | isolamento |

## Suelo

| castellano | portugués |
|---|---|
| calicata | trincheira |
| limo / grava | silte / cascalho |
| zona radicular | zona das raízes |
| agua útil | água disponível |
| suelo cubierto / pelado | solo coberto / exposto |
| grietas | fendas |
| vertisol | vertissolo |
| turbera | turfeira |
| labranza | preparo do solo |
| siembra / siembra directa | semeadura / plantio direto |
| barbecho | pousio |
| rastrojo | palhada |
| encalado | calagem |
| fertilizante | adubo |
| CEC | CTC |
| material parental | material de origem |
| meteorización | intemperismo |
| arenisca / limolita / lutita | arenito / siltito / folhelho |
| yeso / ceniza / tobas | gipsita / cinza / tufos |

## Pasto y ganado

| castellano | portugués |
|---|---|
| pastizal | campo nativo |
| pastura | pastagem |
| potrero, parcela de pastoreo | piquete |
| rodeo, hacienda | rebanho |
| receptividad | capacidade de suporte |
| rebrote | rebrota |
| sobrepastoreo | sobrepastejo |
| remanente | resíduo |
| ternero / novillito | bezerro / garrote |
| vaquillona / toro | novilha / touro |
| destete / preñada | desmame / prenhe |
| alambrado, cerco | cerca |
| tranquera | porteira |
| varilla de alambrado | balancim |
| electrificador / puesta a tierra | eletrificador / aterramento |
| alfalfa / raigrás | alfafa / azevém |
| pasto ovillo / pasto llorón | capim-dos-pomares / capim-chorão |

## Plantas y manejo

| castellano | portugués |
|---|---|
| monte | mata |
| bosque / sabana / matorral | floresta / savana / matagal |
| hojarasca | serrapilheira |
| frutales | fruteiras / frutíferas |
| cosecha | colheita |
| helada | geada |
| canopeo, dosel | dossel |
| silvopastoril | silvipastoril |
| secano | sequeiro |
| lote (de cultivo) | talhão |
| lote (el rodeo que rota) | lote |
| canteros / masas (de plantas) | canteiros / maciços |

## Las que no van

Existen en los dos idiomas y en Brasil dicen otra cosa. Hay una prueba que falla
si vuelven (`apps/terreno/tests/unit/estetica/palabrasPt.test.ts`).

| no se usa | porque allá es | va |
|---|---|---|
| trepar | una grosería | sobe; trepadeira (la planta) |
| sítio | una chacra chica | local |
| vaso | una maceta | reservatório |
| moinho, a secas | el que muele grano | cata-vento; el otro, moinho de grãos |
| laudo | un dictamen firmado | relatório |

## La app

| castellano | portugués |
|---|---|
| Capas | Camadas |
| pestaña / carpeta | aba / pasta |
| guardar / eliminar / quitar | salvar / excluir / remover |
| compartir / subir / bajar | compartilhar / enviar / baixar |
| proyecto guardado | projeto salvo |
| bitácora de campo | caderno de campo |
| bitácora de diseño | diário de projeto |
| pronóstico / prediagnóstico | previsão / pré-diagnóstico |
| presupuesto / renglón / repago | orçamento / linha / retorno |
| relevamiento | levantamento |
| grilla / celda / píxel | grade / célula / pixel |
| MDE | MDE (MDT es sólo el terreno pelado) |
| plano (el dibujo) | planta |
| lámina exportada / rótulo | prancha / carimbo |
| leyenda | legenda |
| suscripción / cobro | assinatura / cobrança |
| asiento | assento |
| castellano (el idioma) | espanhol |

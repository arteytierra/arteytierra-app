import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { interpolar, marcasDe, partirEnfasis, traducir } from '@arteytierra/i18n/catalogo';
import { idKeyline, nombreDeCapa, PLANTILLA_KEYLINE } from '../../../lib/capasUsuario';
import { textos } from '../../../lib/textos/servidor';
import { pt } from '../../../lib/textos/pt';

/**
 * El guardia de la traducción.
 *
 * Con el castellano como clave, el precio del diseño es que editar una coma de
 * la pantalla deja la entrada del catálogo huérfana y la oración vuelve a
 * salir en castellano **sin que nada se queje**. Este archivo es la mitad del
 * contrato que hace que eso no pase.
 *
 * Las cuatro cosas que vigila, en orden de qué tan caro sale si fallan:
 *
 * 1. **Las marcas `{asi}` sobreviven a la traducción.** Si una traducción
 *    pierde una marca, el número que iba ahí desaparece de la pantalla —«Seu
 *    teste de dias está ativo»— y nadie que lea portugués sabe que faltaba
 *    algo. Es el mismo riesgo que la fase 1 sacó de la prosa, una capa más
 *    arriba, y es el único de los cuatro que miente en vez de degradar.
 * 2. **Cobertura del 100 % en lo declarado traducido.** Si una pantalla gana
 *    una oración y el catálogo no, el test lo dice.
 * 3. **Sin entradas huérfanas.** Una clave que ya no está escrita en ningún
 *    archivo es prosa traducida que se paga y no se usa, y suele ser el rastro
 *    de una edición del castellano que dejó la traducción atrás.
 * 4. **La degradación.** Lo que falta sale en castellano, nunca vacío y nunca
 *    con la clave cruda a la vista.
 *
 * ## Lo que este guardia no podía ver, y la 2d-4 le enseñó
 *
 * Hasta la 2d-4 veía **una oración de dos palabras o más sin ningún valor
 * adentro**, y nada más que eso. Hay cuatro maneras de caer afuera de esa
 * definición y las cuatro estaban abiertas al mismo tiempo:
 *
 * 1. **Un valor adentro de un nodo JSX.** `textoJsxDe` pedía un tramo sin
 *    llaves, así que descartaba el nodo entero en cuanto había un `{dato}` en
 *    el medio. Esconbía «Trabajo sin guardar del {fecha}» en
 *    `MapaTerrenoApp.tsx`, declarado traducido desde la 2b.
 * 2. **Un valor adentro de un literal de plantilla.** `literalesDe` mira la
 *    comilla simple y la doble; la invertida, no. Escondía el aviso del
 *    trazado por crestas y el tooltip de la ETP mes por mes.
 * 3. **Un valor por concatenación.** Lo encontró la 2d-3: el rótulo del
 *    solsticio se armaba con un `${}` y la clave no existía hasta que el
 *    código corría. Se arregló declarando las seis oraciones.
 * 4. **Una sola palabra.** `pareceOracion` pedía dos, porque esa red se
 *    aplica a *todos* los literales y los rótulos de una palabra entran por
 *    los `id` y los diccionarios de datos. Pero para el **texto suelto del
 *    JSX** una palabra alcanza, y ahí estaban ocho: «Orden», «Capa»,
 *    «Dibujo», «Espejo», «Notas», «Redond.», «Rectangular» y los dos
 *    botones de orden de capa.
 *
 * Las cuatro son la misma: **una oración con un valor adentro, o muy corta,
 * se escapaba.** Lo que las junta no es el regex sino el criterio, que ahora
 * está escrito arriba de cada red para que no haya que deducirlo.
 *
 * ## Las dos direcciones, y por qué no son el mismo test
 *
 * La cobertura va del código al catálogo y sólo puede exigirse sobre lo que
 * está **declarado** traducido: de ahí las listas de abajo. Los huérfanos van
 * al revés, del catálogo al código, y ahí la regla es más fuerte y más simple:
 * **la clave tiene que estar escrita, tal cual, en alguno de esos archivos.**
 * Esa es la que atrapa una edición: si alguien le cambia una coma a la
 * oración, la clave vieja deja de existir en el código y queda huérfana.
 */

const RAIZ = path.resolve(__dirname, '../../..');

/**
 * Las pantallas que están traducidas.
 *
 * Es una lista escrita a mano a propósito: declarar qué está traducido es lo
 * que permite exigir el 100 % sobre eso en vez de un porcentaje sobre todo.
 * Sumar una pantalla a la fase 2 es agregarla acá, y el test dice qué falta.
 */
const TRADUCIDOS = [
  // 2a · el camino de la cuenta
  'app/login/page.tsx',
  'app/registro/page.tsx',
  'app/auth/nueva-password/page.tsx',
  'app/bienvenida/page.tsx',
  'app/cuenta/page.tsx',
  'app/cuenta/completar/page.tsx',
  'components/LoginForm.tsx',
  'components/RegistroForm.tsx',
  'components/PasswordUpdateForm.tsx',
  'components/ProfileCompletionForm.tsx',
  'components/CanjearForm.tsx',
  'components/SelectorIdioma.tsx',
  'components/SuscripcionPanel.tsx',
  // 2b · el marco de /mapa
  'components/MapaTerrenoApp.tsx',
  'components/BarraSuperior.tsx',
  'components/DibujoToolbar.tsx',
  'components/FeatureLock.tsx',
  'components/mapa/riel.tsx',
  'components/mapa/controles.tsx',
  // 2c · el panel de capas
  'components/mapa/PanelCapas.tsx',
  'components/mapa/LecturaHumedad.tsx',
  'components/mapa/bitacoraLayer.tsx',
  // 2d · el escalón 1 de la Escala: el clima del terreno.
  'components/ClimaPanel.tsx',
  'components/Cautela.tsx',
  'components/SaludCalculo.tsx',
  // 2d-2 · el balance hídrico, que se dibuja adentro del panel de clima.
  'components/BalanceHidricoBloque.tsx',
  // 2d-3 · el sol: el recurso y el control solar de las aberturas.
  'components/SolarPanel.tsx',
  'components/AleroBloque.tsx',
  // 2d-4 · la leyenda del plano que se exporta. No es una pantalla sino una
  // función pura, y entra en esta lista por lo mismo que las otras: escribe
  // oraciones que una persona lee. Ver `lib/leyendaMapa.ts`.
  'lib/leyendaMapa.ts',
  // 2d-4 · el contexto del predio. Es el único panel donde la cáscara y el
  // contenido se tocan en la misma pantalla: acá se tradujo el marco y quedó
  // marcado lo que sigue en castellano. Ver el encabezado del archivo.
  'components/ContextoPanel.tsx',
  'components/CutFillPanel.tsx',
  'components/CorteDeForrajeBloque.tsx',
  'components/PastoreoPanel.tsx',
  'components/ReservaPredioPanel.tsx',
  'components/ProduccionPanel.tsx',
  'components/RepresaCriteriosBloque.tsx',
  'components/ZonificacionGuiadaBloque.tsx',
  'components/BioconstruccionBloque.tsx',
  'components/SwalesPanel.tsx',
  // 2d-15 · la segunda lectura del agua de ladera. Entra con el motor que
  // la escribe: es el consumidor directo de las plantillas de
  // `lib/criterios.ts`.
  'components/EscurrimientoTabla.tsx',
  // 2d-16 · «dónde no va»: las exclusiones del emplazamiento.
  'components/EmplazamientoBloque.tsx',
  'components/RedServiciosPanel.tsx',
  // 2d-18 · el análisis de suelo.
  'components/SuelosPanel.tsx',
  // 2d-19 · la cuenca de aporte.
  'components/CuencaPanel.tsx',
  // 2d-20 · la alcantarilla del cruce, que cuelga del caudal de pico.
  'components/AlcantarillaBloque.tsx',
  // 2d-21 · la pestaña de Keyline, entera: el panel y el bloque que valida el
  // patrón surco por surco. Entran juntos porque el bloque es hijo del panel.
  'components/KeylinePanel.tsx',
  'components/ValidacionPatronBloque.tsx',
  // 2d-23 · el camellón ancho con surco a pendiente, el tercer hijo de la
  // pestaña. Entra después que sus hermanos porque sus avisos son
  // `AvisoCalculo` y ese contrato se arregló en la 2d-22.
  'components/CamellonBloque.tsx',
  // 2d-25 · la cortina rompevientos. Entra con su motor, que escribe los
  // tres estratos: la pantalla y la tabla juntas, como las cuatro anteriores.
  'components/CortinasPanel.tsx',
  // 2d-26 · la sombra para el ganado. Entra con su motor, que desde esta
  // rebanada habla por plantillas: las citas de fuente salen tal cual y el
  // nombre de la categoría del rodeo viaja como rótulo.
  'components/SombraGanadoBloque.tsx',
  // 2d-27 · el calendario agroclimático, con los cuatro motores que escriben
  // sus oraciones: el calendario, las horas de frío, el fotoperiodo y la
  // evaluación de cada especie. Lo que queda en castellano adentro son las 109
  // entradas de `ESPECIES` —nombre y nota—, que son una rebanada propia, y lo
  // nombra `tests/unit/diseno/calendarioIdioma.test.ts`.
  'components/CalendarioPanel.tsx',
  // 2d-29 · la manguera móvil y las trampas de aire, los dos hijos de la red
  // de servicios. Entra con sus dos motores: los dos escribían oraciones
  // terminadas —el detalle de cada ventosa traía la prominencia adentro— y
  // ahora devuelven plantillas del contrato `Aviso`.
  'components/MangueraVentosasBloque.tsx',
  // 2d-30 · la cobertura del suelo, con su motor. Entra con dos cosas que
  // antes se guardaban escritas: la lectura de la composición y la nota de
  // escorrentía viajaban como prosa adentro de `DatosCobertura`, así que un
  // proyecto analizado en castellano las iba a seguir mostrando en castellano.
  // Ahora se derivan de `items` al mostrarlas y son plantillas del contrato
  // `Aviso`. Lo que el guardia no puede ver de esta rebanada lo mira
  // `tests/unit/diseno/coberturaIdioma.test.ts`.
  'components/CoberturaPanel.tsx',
  // 2d-33 · el master plan. Entra con su motor, y lo que trajo nuevo es que el
  // resultado del motor **se guarda**: `master_plan` viaja en los metadatos
  // del proyecto con el nombre de cada elemento y los motivos por los que esa
  // celda ganó. Acá, al revés que en la cobertura, no se puede derivar al
  // mostrar —volver a correr el motor movería las sugerencias de lugar—, así
  // que el plan viejo se lee con `avisosGuardados` y el nuevo son plantillas.
  // Lo que el guardia no ve de esta rebanada lo mira
  // `tests/unit/diseno/masterplanIdioma.test.ts`.
  'components/MasterPlanPanel.tsx',
  'components/NivelRelieveBloque.tsx',
  'components/InformeView.tsx',
  'app/informe/borrador/InformeBorrador.tsx',
  // 2d-35 · la guía de uso, que es **la primera página estática** del lote:
  // no consulta la sesión y sale `○ (Static)` en el build. Casi todo su
  // texto no está acá sino en `lib/guia.ts`, declarado abajo tabla por
  // tabla, porque la página es el borde y el contenido es dato.
  'app/guia/page.tsx',
  // 2d-36 · las tres páginas legales. Estuvieron fuera de la lista hasta el
  // 12/12/2026 y no por falta de implementación: era una decisión sobre en
  // qué idioma obliga un contrato, y la tomó Jonatan. Las tres dicen al pie,
  // en los dos idiomas, que rige el castellano.
  'app/terminos/page.tsx',
  'app/privacidad/page.tsx',
  'app/arrepentimiento/page.tsx',
  // Los rótulos de quién presta el Servicio. Lo usan las tres de arriba, y
  // los datos —razón social, domicilio, correo— salen de `lib/titular.ts` y
  // no se traducen.
  'components/IdentificacionProveedor.tsx',
  // 2d-37 · el anexo B del informe. Era una de las dos pantallas que seguían
  // en castellano adentro de una hoja portuguesa desde que el informe cambió
  // de idioma en la 2d-34; la otra son las tres entregas de papel. Lo que
  // había que mover no era esta pantalla sino `lib/modeloDeclarado.ts`, que
  // armaba sus oraciones con los números adentro.
  'components/ModeloDeclaradoAnexo.tsx',
  // 2d-38 · el renderizador de las cuatro planillas de replanteo. Entra tarde y
  // no por olvido: tres de las pantallas que lo usan —`CutFillPanel`,
  // `SwalesPanel` y `KeylinePanel`— estaban declaradas desde la 2d-4 y la
  // 2d-21, y la tabla salía en castellano adentro de las tres. **Una pantalla
  // que delega su tabla en un componente que nadie declaró queda vigilada por
  // la mitad.**
  'components/PlanillaBloque.tsx',
  // 2d-38 · las tres entregas de papel del informe: la planilla, la lista de
  // materiales y el plan por etapas. Eran la última pantalla del informe sin
  // traducir, y desde la 2d-34 —cuando el informe pasó a resolver el idioma del
  // lector— eran la única hoja que salía en castellano adentro de un informe en
  // portugués.
  'components/EntregasDePapel.tsx',
  // 24/12/2026 · el control con el que el comitente aprueba una etapa.
  // Entra declarado desde el día uno: cuelga del plan por etapas, que
  // ya hablaba portugués, y un control en castellano adentro habría
  // sido la única parte en castellano de un informe en portugués.
  'components/AprobarEtapa.tsx',
  // La bitácora de campo, con el pronóstico, el satélite y el indicador.
  'app/bitacora/page.tsx',
  'components/BitacoraCampo.tsx',
  'components/IrAVer.tsx',
  'components/GuiaSueloCubierto.tsx',
  'components/LoQueViene.tsx',
  'components/AvisosPorCorreo.tsx',
  'components/ComoVieneElAgua.tsx',
  'components/ComoVieneLaVegetacion.tsx',
  'components/BandaAnual.tsx',
  'components/RegeneracionHidrica.tsx',
  // 26/12/2026 · la puerta pública, el asistente, los asientos y el pago.
  'app/prediagnostico/page.tsx',
  'components/PrediagnosticoForm.tsx',
  'components/MarcaCastellano.tsx',
  'components/AsistenteDelAgua.tsx',
  'components/GuiaPrimerosPasos.tsx',
  'components/PreguntaALaGuia.tsx',
  'components/RespuestasDeLaGuia.tsx',
  'components/FaltaParaPreguntar.tsx',
  'components/AsientosEstudio.tsx',
  'components/SuscribirConfirm.tsx',
  // Y los paneles de /mapa que seguían en castellano, con sus motores.
  'components/AnalisisRelievePanel.tsx',
  'components/AptitudPanel.tsx',
  'components/CaminosPanel.tsx',
  'components/TrazaPendienteBloque.tsx',
  'components/CaptacionPanel.tsx',
  'components/CarbonoPanel.tsx',
  'components/CortafuegosPanel.tsx',
  'components/EconomiaPanel.tsx',
  'components/ElectrificadorBloque.tsx',
  'components/EntornoPanel.tsx',
  'components/EscalaPermanenciaPanel.tsx',
  'components/PerfilPanel.tsx',
  'components/RiegoPanel.tsx',
  'components/SectoresPanel.tsx',
  'components/SilvopasturaPanel.tsx',
  'components/SitiosRepresaPanel.tsx',
  'components/SombrasPanel.tsx',
  'components/TopografiaPanel.tsx',
  'components/VasoRealBloque.tsx',
  'components/VertederoBloque.tsx',
  'components/ZonificacionPanel.tsx',
  // 28/12/2026 · lo que quedaba del mapa: el plano, sus controles, la carga de
  // mojones, los proyectos y los carteles.
  'components/BuscadorLugar.tsx',
  'components/ComandoPalette.tsx',
  'components/ControlesMapa.tsx',
  'components/EscenariosPanel.tsx',
  'components/MapLeaflet.tsx',
  'components/Modal.tsx',
  'components/MojonForm.tsx',
  'components/PerfilProfesionalModal.tsx',
  'components/PoligonoPanel.tsx',
  'components/ProyectosPanel.tsx',
  'components/Vista3D.tsx',
  'components/RecorridoAguaDock.tsx',
  'components/TormentaDock.tsx',
  'components/LlenadoDock.tsx',
  'components/VistaHistorica.tsx',
  'components/mapa/OverlaysCaptura.tsx',
  'components/mapa/RodeoEditor.tsx',
  'components/mapa/cad.tsx',
  // Y las pantallas que viven afuera del proveedor de idioma.
  'app/error.tsx',
  'app/global-error.tsx',
  'app/not-found.tsx',
  'app/informe/[token]/error.tsx',
  'app/informe/[token]/page.tsx',
  'app/informe/metadatosDeLaPagina.ts',
  'app/canjear/page.tsx',
  'app/suscribir/page.tsx',
  'app/mapa/page.tsx',
  'components/RegistrarSW.tsx',
  // Las rutas dicen sus propios errores en el idioma de quien pregunta, con
  // `lib/idiomaRuta.ts`. No están las que nadie lee: las teselas, el modelo de
  // elevación —la pantalla degrada sin mostrar el motivo— y las internas.
  'lib/auth/apiGuard.ts',
  'lib/rateLimit.ts',
  'app/api/asientos/route.ts',
  'app/api/asistente/route.ts',
  'app/api/guia/route.ts',
  'lib/asistente/cupo.ts',
  'lib/asistente/falloDelModelo.ts',
  'app/api/bioma/route.ts',
  'app/api/canjear/route.ts',
  'app/api/clima-diario/indices/route.ts',
  'app/api/clima-diario/route.ts',
  'app/api/clima-diario/ventana/route.ts',
  'app/api/clima/daymet/route.ts',
  'app/api/clima/koppen/route.ts',
  'app/api/clima/route.ts',
  'app/api/cobertura/route.ts',
  'app/api/cuenta/idioma/route.ts',
  'app/api/cuenta/perfil/route.ts',
  'app/api/elevacion/route.ts',
  'app/api/entorno/route.ts',
  'app/api/geocoder/route.ts',
  'app/api/geologia/route.ts',
  'app/api/precipitacion/route.ts',
  'app/api/prediagnostico/route.ts',
  'app/api/pronostico/route.ts',
  'app/api/regeneracion/route.ts',
  'app/api/saberes/route.ts',
  'app/api/satelite/route.ts',
  'app/api/satelite/vegetacion/route.ts',
  'app/api/suelo/route.ts',
  'app/api/suelo/ssurgo/route.ts',
  'app/api/wayback/route.ts',
];

// No están `app/layout.tsx` y `app/manifest.ts`: el nombre de la pestaña de
// inicio y el de la app instalada son la marca con su lema.

/**
 * Rutas cuya prosa no llega a ninguna pantalla: el `fuente` largo con el que la
 * serie diaria explica su método a quien abre la respuesta, y la consulta SQL
 * al servicio de suelos de Estados Unidos. De éstas se exige el portugués de sus
 * errores, y no que todo lo demás pase por `t()`.
 */
const SOLO_SUS_ERRORES = new Set([
  'app/api/clima-diario/route.ts',
  'app/api/clima-diario/indices/route.ts',
  'app/api/clima-diario/ventana/route.ts',
  'app/api/suelo/ssurgo/route.ts',
]);

/**
 * Lo que se traduce en el borde: constantes de módulo con texto castellano.
 *
 * Son arrays y records que se evalúan al importar el archivo, mucho antes de
 * que exista una request y de que se sepa en qué idioma hay que hablar, así
 * que no pueden llamar a `t()`. El castellano del dato es la clave y la
 * traducción pasa donde se dibuja: `t(def.label)`, `t(NOMBRE_HERRAMIENTA[m])`,
 * `t(rotuloEstado(...))`.
 *
 * Se declara el **bloque** y no el archivo entero porque en el mismo archivo
 * suele haber literales que no son texto de pantalla: en `lib/entitlements.ts`
 * están los nombres de plan, que no se traducen nunca.
 */
const BLOQUES_INDIRECTOS: Array<{
  rel: string;
  nombre: string;
  /**
   * Campos de la tabla cuyo valor es **dato y no texto de pantalla**, y que
   * por eso se sacan antes de mirar los literales.
   *
   * Lo trajo la 2d-28, con las 109 especies. Cada entrada lleva su binomio
   * latino —`Coffea arabica`— y la lista de clases Köppen donde está
   * documentada —`['Af', 'Am', 'Aw']`—. Las dos cosas tienen mayúscula, así
   * que para `esProsa` son prosa; ninguna se traduce, porque el binomio es
   * latín y el código Köppen es una sigla.
   *
   * La alternativa era nombrar los 109 binomios y las 31 clases en
   * `SIN_TRADUCIR_A_PROPOSITO`, y eso falla del lado peligroso: agregar una
   * especie rompe el test pidiendo que se traduzca su binomio, y la salida
   * más corta para quien lo vea es ponerlo en el catálogo. Declarar el campo
   * falla del lado bueno: el binomio nuevo no se pide nunca y el `nombre` y
   * la `nota` nuevos sí.
   *
   * No se puede reconocer un binomio por su forma —dos palabras, la primera
   * con mayúscula— y vale saber por qué: «Cultivo principal» tiene la misma
   * forma, y una regla así se tragaría rótulos de verdad sin que nada avise.
   */
  salvo?: readonly string[];
  /**
   * Toda la tabla es texto de pantalla, aunque parezca una lista de
   * identificadores. «ene» y «feb» no tienen mayúscula, acento ni espacio, así
   * que para `esProsa` son claves internas y nadie pediría traducirlas.
   */
  todo?: true;
}> = [
  { rel: 'lib/suscripcionEstado.ts',     nombre: 'rotuloEstado' },
  { rel: 'lib/mapa/modoMapa.ts',         nombre: 'NOMBRE_HERRAMIENTA' },
  { rel: 'lib/mapa/modoMapa.ts',         nombre: 'etiquetaModo' },
  { rel: 'lib/entitlements.ts',          nombre: 'BENEFICIO_FEATURE' },
  { rel: 'components/mapa/riel.tsx',     nombre: 'TAB_DEFS' },
  { rel: 'components/mapa/riel.tsx',     nombre: 'GRUPOS_RIEL' },
  // Las cuatro sub-pestañas del panel de represas, que es el más largo de la
  // app. Nadie las había declarado, así que no estaban traducidas y nada lo
  // pedía: un bloque indirecto que no está en esta lista es invisible por
  // construcción, y por eso la lista es el contrato. Las encontró la red de
  // una palabra de la 2d-4 —las cuatro son de una palabra—.
  { rel: 'components/mapa/riel.tsx',     nombre: 'SUBS_REPRESA' },
  { rel: 'components/DibujoToolbar.tsx', nombre: 'HERRAMIENTAS' },
  { rel: 'components/ComandoPalette.tsx', nombre: 'ATAJOS' },
  // Los hooks corren afuera del proveedor: declaran la oración y la traduce
  // quien la muestra.
  { rel: 'hooks/useCuenca.ts',           nombre: 'AVISOS_CUENCA' },
  { rel: 'components/RedServiciosPanel.tsx', nombre: 'CAUDAL_DE_ARTEFACTOS' },
  { rel: 'lib/hidraulica.ts',            nombre: 'MATERIALES' },
  { rel: 'lib/represasGuardadas.ts',     nombre: 'RESUMEN_REPRESA' },
  { rel: 'hooks/useCapturaPng.ts',       nombre: 'FALLA_CAPTURA' },
  { rel: 'hooks/useArmarInforme.ts',     nombre: 'useArmarInforme' },
  // El rodeo. El `fuente` de cada categoría es la cita y no se traduce.
  { rel: 'lib/categorias.ts',            nombre: 'ESPECIES' },
  { rel: 'lib/categorias.ts',            nombre: 'CATEGORIAS', salvo: ['fuente'] },
  // La bitácora de campo, que se carga en `/bitacora` y se mira en el mapa.
  { rel: 'lib/bitacora.ts',              nombre: 'CATEGORIAS_BITACORA' },
  { rel: 'lib/bitacora.ts',              nombre: 'UNIDADES_BITACORA' },
  { rel: 'lib/bitacora.ts',              nombre: 'PLANTILLAS_ENTRADA' },
  { rel: 'lib/fechaCorta.ts',            nombre: 'MESES_ABR', todo: true },
  { rel: 'lib/fechaCorta.ts',            nombre: 'DIAS_SEMANA', todo: true },
  { rel: 'lib/fechaCorta.ts',            nombre: 'haceCuanto' },
  { rel: 'lib/pronostico.ts',            nombre: 'FUENTE_PRONOSTICO' },
  { rel: 'lib/pronostico.ts',            nombre: 'ATRIBUCION_PRONOSTICO' },
  { rel: 'lib/pronostico.ts',            nombre: 'DERIVADO_PRONOSTICO' },
  { rel: 'lib/pronostico.ts',            nombre: 'PLANTILLAS_PRONOSTICO' },
  { rel: 'lib/pronostico.ts',            nombre: 'PLANTILLAS_MIRAR' },
  // El satélite. La atribución no está: es la fórmula que exige la licencia, en
  // inglés. Los mensajes de cuando un pedido falla están en sus funciones.
  { rel: 'lib/satelite.ts',              nombre: 'FUENTE_SATELITE' },
  { rel: 'lib/satelite.ts',              nombre: 'PLANTILLAS_SATELITE' },
  { rel: 'lib/satelite.ts',              nombre: 'PLANTILLAS_IR_A_VER' },
  { rel: 'lib/satelite.ts',              nombre: 'obtenerEspejo' },
  { rel: 'lib/vegetacion.ts',            nombre: 'FUENTE_VEGETACION' },
  { rel: 'lib/vegetacion.ts',            nombre: 'FUENTE_LLUVIA_MENSUAL' },
  { rel: 'lib/vegetacion.ts',            nombre: 'PLANTILLAS_VEGETACION' },
  { rel: 'lib/vegetacion.ts',            nombre: 'PLANTILLAS_PORQUE' },
  { rel: 'lib/vegetacion.ts',            nombre: 'PLANTILLAS_IR_A_VER_VEGETACION' },
  { rel: 'lib/vegetacion.ts',            nombre: 'obtenerVegetacion' },
  { rel: 'hooks/useSatelite.ts',         nombre: 'useSatelite' },
  // El indicador de regeneración. Las citas van como se publicaron.
  { rel: 'lib/regeneracion.ts',          nombre: 'FUENTES_REGENERACION' },
  { rel: 'lib/regeneracion.ts',          nombre: 'NOTA_DE_SUELO' },
  { rel: 'lib/regeneracion.ts',          nombre: 'TITULOS_LINEA' },
  { rel: 'lib/regeneracion.ts',          nombre: 'LINEA_EN_ORACION' },
  { rel: 'lib/regeneracion.ts',          nombre: 'PLANTILLAS_TITULAR' },
  { rel: 'lib/regeneracion.ts',          nombre: 'PLANTILLAS_RETENIDA' },
  { rel: 'lib/regeneracion.ts',          nombre: 'PLANTILLAS_INFILTRADA' },
  { rel: 'lib/regeneracion.ts',          nombre: 'PLANTILLAS_COBERTURA' },
  { rel: 'lib/regeneracion.ts',          nombre: 'PLANTILLAS_CARBONO' },
  { rel: 'lib/regeneracion.ts',          nombre: 'PLANTILLAS_PASOS' },
  { rel: 'lib/regeneracion.ts',          nombre: 'ANALISIS_QUE_FALTAN' },
  { rel: 'components/RegeneracionHidrica.tsx', nombre: 'DISTINTIVOS' },
  { rel: 'components/RegeneracionHidrica.tsx', nombre: 'DE_DONDE' },
  { rel: 'lib/shaders.ts',               nombre: 'PALETAS_ELEV' },
  { rel: 'lib/humedadTopografica.ts',    nombre: 'PLANTILLAS_HUMEDAD' },
  { rel: 'lib/trazaPendiente.ts',        nombre: 'PLANTILLAS_TRAZA' },
  { rel: 'lib/irAVer.ts',                nombre: 'QUE_MIRAR' },
  // ── 2d-37 · el modelo declarado ────────────────────────────────────────────
  //
  // Las plantillas del motor y los rótulos de sus entradas. Van como bloque
  // indirecto y no como pantalla porque el motor es puro: declara la oración
  // con sus marcas y el anexo la cierra con `traducirAviso`.
  { rel: 'lib/modeloDeclarado.ts',       nombre: 'PLANTILLAS_MODELO' },
  { rel: 'lib/nivelRelieve.ts',          nombre: 'PLANTILLAS_NIVEL' },
  { rel: 'lib/nivelRelieve.ts',          nombre: 'ROTULO_NIVEL' },
  // Las tres magnitudes declaran adentro de la función el nombre de la
  // magnitud, el rótulo de cada entrada y qué hay que ir a medir con qué. Es
  // texto de pantalla escrito en el motor, igual que `rotuloEstado`.
  // El nombre de cada magnitud, el rótulo de cada entrada y qué hay que ir a
  // medir con qué. Estaban escritos adentro de las tres funciones `declarar*`
  // y de ahí los sacó esta rebanada: el recorte del guardia es el bloque de
  // una constante con nombre y no entra en el cuerpo de una función, así que
  // una oración ahí adentro no la vigila nada.
  { rel: 'lib/modeloDeclarado.ts',       nombre: 'MAGNITUD' },
  { rel: 'lib/modeloDeclarado.ts',       nombre: 'ROTULO_ENTRADA' },
  { rel: 'lib/modeloDeclarado.ts',       nombre: 'MEDICION' },
  // De la exactitud publicada sólo `base_declarada` es prosa —«punto a punto
  // dentro de un área de 1° × 1°»—. `fuente` es la cita del manual del
  // proveedor y una cita no se traduce nunca; `nota` es la trazabilidad de por
  // qué se eligió ese número, que no sale impresa en ninguna pantalla y cita
  // en inglés la especificación de la misión.
  { rel: 'lib/modeloDeclarado.ts', nombre: 'EXACTITUD_DEM',
    salvo: ['fuente', 'nota'] },
  // El nombre del modelo de elevación. Nueve de los diez son nombres de
  // producto y en portugués se escriben igual; el décimo, «DEM propio», es
  // prosa. Estaba sin declarar desde la 2d-1 y por eso nadie pedía su
  // portugués: el anexo fue la primera pantalla traducida que lo imprime.
  { rel: 'lib/grillaElevacion.ts',       nombre: 'ETIQUETA_RELIEVE' },
  // La forma de cada magnitud adentro de una oración. Bajarle la mayúscula a
  // un rótulo traducido es una decisión de idioma: la minúscula está escrita.
  { rel: 'components/ModeloDeclaradoAnexo.tsx', nombre: 'MAGNITUD_EN_ORACION' },
  // ── 2d-38 · la planilla de replanteo ───────────────────────────────
  //
  // Las plantillas de las cuatro planillas, los rótulos de la lista de entrega
  // y los del CSV. El CSV entra por lo mismo que los otros dos: el archivo que
  // se baja es una hoja que alguien lee, y sus cabeceras estaban escritas
  // adentro de `planillaCSV`, donde el recorte del guardia no entra.
  { rel: 'lib/planilla.ts',              nombre: 'PLANTILLAS_PLANILLA' },
  { rel: 'lib/planilla.ts',              nombre: 'ROTULO_ENTREGA' },
  { rel: 'lib/planilla.ts',              nombre: 'ROTULO_CSV' },
  // Para qué es el relevamiento. TR-62 lo exige en el encabezado y la planilla
  // lo imprime: es un rótulo y se traduce en el borde, como `rotuloEstado`.
  { rel: 'lib/planilla.ts',              nombre: 'PROPOSITO_TEXTO' },

  // ── 2d-38b · la lista de materiales y el plan por etapas ────────────
  //
  // Las otras dos entregas de papel. Las tres tablas de rótulos de materiales
  // —estado, qué significa cada estado y dónde se mide la cantidad— estaban
  // sin declarar desde que existen: las imprimía `EntregasDePapel.tsx`, que
  // tampoco estaba declarado, así que nadie pedía su portugués.
  { rel: 'lib/materiales.ts',            nombre: 'PLANTILLAS_MATERIALES' },
  { rel: 'lib/materiales.ts',            nombre: 'RUBRO' },
  { rel: 'lib/materiales.ts',            nombre: 'SALIDA_TEXTO' },
  { rel: 'lib/materiales.ts',            nombre: 'FORMA_TEXTO', todo: true },
  { rel: 'lib/materiales.ts',            nombre: 'ESTADO_TEXTO' },
  { rel: 'lib/materiales.ts',            nombre: 'ESTADO_QUE_SIGNIFICA' },
  { rel: 'lib/materiales.ts',            nombre: 'BASE_TEXTO', todo: true },
  { rel: 'lib/materiales.ts',            nombre: 'CALIDAD_POSTE' },
  { rel: 'lib/materiales.ts',            nombre: 'CALIDAD_ALAMBRE' },
  // Las ocho preguntas del cap. 5 del EFH: la pregunta y cómo la contesta
  // acequia son prosa; `quien` es un dato.
  { rel: 'lib/materiales.ts',            nombre: 'CHECKLIST_EFH5', salvo: ['quien'] },
  { rel: 'lib/etapas.ts',                nombre: 'PLANTILLAS_ETAPAS' },
  { rel: 'lib/etapas.ts',                nombre: 'FACTOR_PERMANENCIA' },
  { rel: 'lib/etapas.ts',                nombre: 'FACTOR_EN_ORACION', todo: true },
  { rel: 'lib/viento.ts',                nombre: 'RUMBOS', todo: true },
  { rel: 'lib/etapas.ts',                nombre: 'CLASE_TEXTO' },
  // El nombre de cada obra del proyecto, que el plan imprime en su lista. Está
  // escrito adentro de la función y no en una tabla, así que entra acá por el
  // nombre de la función: `rasgos`, `clase` y los ids son datos.
  { rel: 'lib/etapas.ts',                nombre: 'obrasDelProyecto',
    salvo: ['id', 'clase', 'rasgos', 'requiere'] },
  { rel: 'lib/shaders.ts',               nombre: 'PALETAS_PEND' },
  { rel: 'lib/erosion.ts',               nombre: 'CLASES_EROSION' },
  { rel: 'lib/masterplan.ts',            nombre: 'TIPOS_ITEM' },
  // 2d-33 · las plantillas del master plan y las cuatro especies de ganado.
  // `AVISOS` son plantillas, como las del balance y las del sol; `EQUIV_EV`
  // es una tabla de rótulos con su factor, y el rótulo es lo único que se
  // muestra —en el `<option>` del selector de especie y adentro del
  // dimensionado del pastoreo, donde viaja como rótulo del aviso—.
  { rel: 'lib/masterplan.ts',            nombre: 'AVISOS' },
  { rel: 'lib/masterplan.ts',            nombre: 'EQUIV_EV' },
  { rel: 'components/SaludCalculo.tsx',  nombre: 'ESTILO' },
  { rel: 'components/SaludCalculo.tsx',  nombre: 'NOMBRE_FUENTE' },
  // Las ocho tablas de Köppen. Son la fuente única de las 31 clases y las
  // leen tres lugares, así que la traducción pasa en el borde —el panel
  // envuelve con `t()` lo que muestra— y no en la tabla. Ver el docblock de
  // `lib/koppenTexto.ts`.
  { rel: 'lib/koppenTexto.ts',           nombre: 'CLASES' },
  { rel: 'lib/koppenTexto.ts',           nombre: 'TERMICO' },
  { rel: 'lib/koppenTexto.ts',           nombre: 'LLUVIA_TROPICAL' },
  { rel: 'lib/koppenTexto.ts',           nombre: 'SEQUEDAD' },
  { rel: 'lib/koppenTexto.ts',           nombre: 'ARIDO_TERMICO' },
  { rel: 'lib/koppenTexto.ts',           nombre: 'ESTACION_SECA' },
  { rel: 'lib/koppenTexto.ts',           nombre: 'VERANO' },
  { rel: 'lib/koppenTexto.ts',           nombre: 'POLAR' },
  // Los doce meses y las seis clases de aridez, por el mismo motivo: el mes
  // se guarda en el proyecto y se compara con `includes`.
  { rel: 'lib/clima.ts',                 nombre: 'MESES' },
  { rel: 'lib/clima.ts',                 nombre: 'CLASES_ARIDEZ' },
  // Las cuatro oraciones de qué se mueve entre dos clases.
  { rel: 'lib/koppenBeck.ts',            nombre: 'queSeMueve' },
  // Los tres rótulos de vigencia de una práctica documentada. Van en una
  // tabla y no en el JSX porque la clave es el valor guardado de la ficha.
  { rel: 'components/ContextoPanel.tsx', nombre: 'ROTULO_VIGENCIA' },
  // 2d-5 · las cinco preguntas del corte de forraje. En cada opción el `v` se
  // guarda en el proyecto y se compara, y el `t` es lo único que se muestra:
  // por eso la traducción pasa en el `<option>` y no en la tabla.
  { rel: 'components/CorteDeForrajeBloque.tsx', nombre: 'CUANDO' },
  { rel: 'components/CorteDeForrajeBloque.tsx', nombre: 'QUE_SE_CORTO' },
  { rel: 'components/CorteDeForrajeBloque.tsx', nombre: 'PESO' },
  { rel: 'components/CorteDeForrajeBloque.tsx', nombre: 'QUE_HABIA' },
  { rel: 'components/CorteDeForrajeBloque.tsx', nombre: 'INSUMOS' },
  // 2d-7 · las nueve clases de fuente de agua del predio y los tres grupos
  // del selector. El `tipo` se guarda en el proyecto, así que la clave del
  // record es el dato y lo único que se muestra es `label` y `nota`: la
  // traducción pasa en el panel, con `t(TIPOS_FUENTE[tipo].label)`.
  { rel: 'lib/reservaPredio.ts',         nombre: 'TIPOS_FUENTE' },
  { rel: 'lib/reservaPredio.ts',         nombre: 'ESCENARIOS_RACHA' },
  { rel: 'lib/reservaPredio.ts',         nombre: 'FUENTE_AH590_RESERVA' },
  { rel: 'lib/reservaPredio.ts',         nombre: 'FUENTE_FAO56_ESPEJO' },
  { rel: 'lib/reservaPredio.ts',         nombre: 'FUENTE_RACHA' },
  { rel: 'lib/balanceAgua.ts',           nombre: 'ROTULO_ORIGEN' },
  { rel: 'lib/balanceAgua.ts',           nombre: 'MESES_ABR', todo: true },
  { rel: 'components/ReservaPredioPanel.tsx', nombre: 'GRUPOS' },
  // 2d-11 · la zonificación guiada. Tres bloques, y el primero es el caso
  // nuevo: `rumboEnPalabras` es una **función** de módulo, no una tabla, y
  // entra por lo mismo que `rotuloEstado` --se evalúa al importar el archivo
  // y devuelve el castellano, que el uso envuelve con `t()`--.
  { rel: 'components/ZonificacionGuiadaBloque.tsx', nombre: 'rumboEnPalabras', todo: true },
  // Para qué sirve cada ancho de retiro ribereño. El `id` se guarda y el
  // `para` es lo único que se muestra.
  { rel: 'lib/emplazamiento.ts',         nombre: 'BUFFERS_CAUCE' },
  // 2d-16 · el nombre de cada regla de exclusión y la advertencia que este
  // módulo tiene que decir siempre. La norma local estaba partida en cuatro
  // literales con `+`, así que la oración no existía escrita en ningún lado:
  // ahora es un literal solo, y por eso se puede pedir.
  { rel: 'lib/emplazamiento.ts',         nombre: 'TITULOS_EXCLUSION' },
  { rel: 'lib/emplazamiento.ts',         nombre: 'LA_NORMA_LOCAL_MANDA' },
  // 2d-16 · las seis redes de servicio. El `id` se guarda y se dibuja con su
  // color; el `nombre` y la `nota` son lo único que se lee.
  { rel: 'lib/servicios.ts',             nombre: 'SERVICIOS' },
  // Los artefactos que cuelgan de una red. La `nota` de cada uno no se dibuja.
  { rel: 'lib/artefactos.ts',            nombre: 'ARTEFACTOS_DOMESTICOS', salvo: ['nota'] },
  { rel: 'lib/artefactos.ts',            nombre: 'ARTEFACTOS_PRODUCCION', salvo: ['nota'] },
  { rel: 'lib/artefactos.ts',            nombre: 'ARTEFACTOS_RIEGO', salvo: ['nota'] },
  { rel: 'lib/artefactos.ts',            nombre: 'FUENTE_SIMULTANEIDAD_CONJUNTO' },
  // 2d-16 · los tres grupos de la lista de artefactos. El título viaja como
  // prop y lo envuelve `ListaArtefactos`.
  { rel: 'components/RedServiciosPanel.tsx', nombre: 'GRUPOS_ARTEFACTOS' },
  // Las seis frecuencias de visita de Mollison, con su cita textual y su
  // nota. Son la fuente única de «cada zona es una frecuencia, no un radio».
  { rel: 'lib/zonificacionGuiada.ts',    nombre: 'FRECUENCIA_ZONA' },
  { rel: 'lib/zonificacionGuiada.ts',    nombre: 'EL_ANILLO_NO_ES_LA_ZONA' },
  { rel: 'lib/zonificacionGuiada.ts',    nombre: 'LA_CARRETILLA_NO_ES_UN_EXCURSIONISTA' },
  { rel: 'lib/zonificacionGuiada.ts',    nombre: 'FUENTE_IMHOF' },
  // 2d-12 · la bioconstrucción. `AVISOS` son plantillas, como las del balance
  // y las del sol; `CHIP_VEREDICTO` y `LAS_CINCO` son tablas de rótulos. Los
  // regímenes de humedad y las clases de exposición son una palabra en
  // minúscula, que este guardia no puede ver: los nombra
  // `tests/unit/clima/bioconstruccionIdioma.test.ts`.
  { rel: 'lib/bioconstruccion.ts',       nombre: 'AVISOS' },
  { rel: 'lib/bioconstruccion.ts',       nombre: 'TECNICAS' },
  // 2d-14 · las cuatro lecturas del tiempo de vaciado de un swale.
  { rel: 'components/SwalesPanel.tsx',   nombre: 'INFIL' },
  // 2d-15 · los criterios de obra. `AVISOS` son plantillas, como las del
  // balance, las del sol y las de la bioconstrucción: el motor devuelve cuál
  // usar y con qué valores, y la pantalla la cierra con `traducirAviso`. Los
  // agujeros que este guardia no puede ver --una marca sin valor, un aviso
  // que nadie alcanza-- los mira
  // `tests/unit/diseno/criteriosIdioma.test.ts`.
  { rel: 'lib/criterios.ts',             nombre: 'AVISOS' },
  // Las cuatro clases de suelo de la tabla 8.3. El `id` se guarda en el
  // proyecto y el `nombre` es lo único que se muestra: la traducción pasa en
  // el `<option>`. La `ayuda` no la imprime ninguna pantalla todavía, y se
  // traduce igual porque está escrita para leerse.
  { rel: 'lib/criterios.ts',             nombre: 'SUELOS_ESCURRIMIENTO' },
  { rel: 'components/BioconstruccionBloque.tsx', nombre: 'CHIP_VEREDICTO' },
  { rel: 'components/BioconstruccionBloque.tsx', nombre: 'LAS_CINCO' },
  // Lo que el motor del balance hídrico tiene para decir. `AVISOS` no es una
  // tabla de rótulos como las de arriba: son **plantillas** con marcas
  // `{asi}`, y el motor devuelve cuál usar y con qué valores en vez de
  // escribir la oración. Para este guardia da igual —texto castellano que
  // tiene que estar en el catálogo— y por eso entra acá y no hace falta una
  // red aparte. Ver el docblock de `lib/balanceHidrico.ts`.
  { rel: 'lib/balanceHidrico.ts',        nombre: 'AVISOS' },
  { rel: 'lib/balanceHidrico.ts',        nombre: 'REGIMENES_HUMEDAD' },
  { rel: 'lib/balanceHidrico.ts',        nombre: 'LO_FRENA_EL_FRIO' },
  { rel: 'lib/balanceHidrico.ts',        nombre: 'NIVELES_LLUVIA' },
  // 2d-3 · el sol. `AVISOS` de `alero.ts` son plantillas, como las del
  // balance; el resto son tablas de rótulos.
  { rel: 'lib/alero.ts',                 nombre: 'AVISOS' },
  { rel: 'lib/alero.ts',                 nombre: 'NOMBRE_ORIENTACION' },
  { rel: 'lib/solar.ts',                 nombre: 'POTENCIAL' },
  { rel: 'lib/solar.ts',                 nombre: 'DESCRIPCION' },
  { rel: 'lib/solar.ts',                 nombre: 'USOS' },
  { rel: 'lib/solar.ts',                 nombre: 'HACIA_EL_ECUADOR' },
  // Las seis oraciones del solsticio y los cuatro rótulos cortos. Hasta la
  // 2d-3 se armaban con una concatenación, así que **la clave no existía
  // hasta que el código corría**: el catálogo tenía las tres del hemisferio
  // sur —las que alguien vio en pantalla— y el guardia no podía pedir las
  // otras tres porque no había dónde leerlas. En Manaos y en Ciudad de
  // México el rótulo del arco solar salía en castellano, con los tests en
  // verde. Declaradas, esto no puede volver a pasar.
  { rel: 'lib/estaciones.ts',            nombre: 'SOLSTICIOS' },
  { rel: 'lib/estaciones.ts',            nombre: 'EQUINOCCIOS' },
  { rel: 'lib/estaciones.ts',            nombre: 'EQUINOCCIO_CORTO' },
  { rel: 'lib/estaciones.ts',            nombre: 'SOLSTICIOS_CORTO' },
  { rel: 'lib/estaciones.ts',            nombre: 'ETIQUETAS_TRIMESTRE' },
  { rel: 'lib/estaciones.ts',            nombre: 'NOMBRES_SUR' },
  { rel: 'lib/estaciones.ts',            nombre: 'NOMBRES_NORTE' },
  { rel: 'lib/estaciones.ts',            nombre: 'NOMBRES_TROPICO' },
  // 2d-18 · el análisis de suelo. Seis tablas de `lib/suelos.ts` que antes
  // vivían sueltas adentro de las funciones que las usan —y la de los grupos
  // hidrológicos estaba escrita **dos veces**, una por función—. Son
  // oraciones completas sin ninguna marca: no hacen falta plantillas, basta
  // con que vivan en el módulo para poder pedirlas.
  { rel: 'lib/suelos.ts',                nombre: 'AGUA_UTIL_CLASES' },
  { rel: 'lib/suelos.ts',                nombre: 'GRUPOS_HIDRO' },
  { rel: 'lib/suelos.ts',                nombre: 'INTERP_PH' },
  { rel: 'lib/suelos.ts',                nombre: 'INTERP_CARBONO' },
  { rel: 'lib/suelos.ts',                nombre: 'TEXTURA_DESC' },
  { rel: 'lib/suelos.ts',                nombre: 'INTERP_FERTILIDAD' },
  { rel: 'lib/suelos.ts',                nombre: 'RECOMENDACIONES_SUELO' },
  // Las doce clases del triángulo USDA. La **clave** es el id con el que
  // `lib/usle.ts` indexa la erodabilidad K, así que el id no se toca: lo que
  // se traduce es el nombre que se muestra, y se traduce en el borde.
  { rel: 'lib/textura.ts',               nombre: 'NOMBRE_CLASE_USDA' },
  { rel: 'lib/textura.ts',               nombre: 'SIN_CLASE_TEXTURA' },
  // Los rótulos de los tres regímenes del «por qué» y las fuentes de la
  // sección. El `detalle` y el `manejo` de cada régimen los sigue armando
  // `biologiaDelSuelo` pegando párrafos con `+`: entran cuando ese motor
  // adopte el contrato `Aviso`.
  { rel: 'lib/sueloPorQue.ts',           nombre: 'PORQUE_LAVADO' },
  { rel: 'lib/sueloPorQue.ts',           nombre: 'PORQUE_TEXTURA' },
  { rel: 'lib/sueloPorQue.ts',           nombre: 'lecturaLavado' },
  { rel: 'lib/sueloPorQue.ts',           nombre: 'lecturaTextura' },
  { rel: 'lib/sueloPorQue.ts',           nombre: 'AGUA_Y_AIRE' },
  { rel: 'lib/sueloPorQue.ts',           nombre: 'biologiaDelSuelo' },
  { rel: 'lib/sueloPorQue.ts',           nombre: 'huellaVegetacion' },
  { rel: 'lib/sueloPorQue.ts',           nombre: 'ROTULO_HUMEDAD' },
  { rel: 'lib/sueloPorQue.ts',           nombre: 'ROTULO_TERMICO' },
  { rel: 'lib/sueloPorQue.ts',           nombre: 'ROTULO_INTENSIDAD' },
  { rel: 'lib/sueloPorQue.ts',           nombre: 'REGIMEN_BIOLOGICO' },
  { rel: 'lib/sueloPorQue.ts',           nombre: 'FUENTES_POR_QUE' },
  // La roca de abajo: el detalle del mapa, la advertencia que va siempre y la
  // atribución de Macrostrat. `CONSECUENCIA` —las once familias de roca con
  // lo que cada una le hereda al suelo— son treinta y tres párrafos pegados
  // con `+`, y entran en la tajada que los junte.
  // Los títulos de los catorce capítulos del informe, para el índice y para
  // el encabezado de cada sección. Están arriba del componente y no adentro
  // porque un bloque declarado tiene que ser un nombre de módulo: una tabla
  // escrita dentro de una función es, para acá, igual a una que no existe
  // (la lección de la 2d-18).
  { rel: 'components/InformeView.tsx',   nombre: 'TITULOS' },
  // 2d-34 · los «aspectos a considerar» del resumen ejecutivo. `ASPECTOS` son
  // plantillas del contrato `Aviso`, como las del balance y las del sol: el
  // motor declara la oración y la pantalla la cierra con `traducirParrafo`.
  { rel: 'lib/aspectosInforme.ts',       nombre: 'ASPECTOS' },
  // Las ocho clases de actividad del contexto del predio. La cantidad y la
  // distancia de cada una son avisos de la misma lib, y los rótulos de lo que
  // se encontró están en las tablas de más abajo.
  { rel: 'lib/contextoActual.ts',        nombre: 'ROTULO_CLASE' },
  { rel: 'lib/rocaMadre.ts',             nombre: 'CONSECUENCIA' },
  { rel: 'lib/fuenteDicha.ts',           nombre: 'PIEZAS_DE_FUENTE' },
  { rel: 'lib/pueblosOriginarios.ts',    nombre: 'REGISTRO_CL_FALTANTE', salvo: ['organismo'] },
  { rel: 'lib/pueblosOriginarios.ts',    nombre: 'REGISTRO_PY_FALTANTE', salvo: ['organismo'] },
  { rel: 'lib/pueblosOriginarios.ts',    nombre: 'REGISTRO_PE_FALTANTE', salvo: ['organismo'] },
  { rel: 'lib/pueblosOriginarios.ts',    nombre: 'REGISTRO_BR_FALTANTE', salvo: ['organismo'] },
  { rel: 'lib/pueblosOriginarios.ts',    nombre: 'REGISTRO_MX_FALTANTE', salvo: ['organismo'] },
  { rel: 'lib/pueblosOriginarios.ts',    nombre: 'REGISTRO_GT_FALTANTE' },
  { rel: 'lib/pueblosOriginarios.ts',    nombre: 'FECHA_REGISTRO_AR' },
  { rel: 'lib/censoIndigena2020Mx.ts',   nombre: 'AUTOADSCRIPCION_MX' },
  { rel: 'lib/pueblosOriginarios.ts',    nombre: 'FUENTE_CENSO_2022_PY', salvo: ['label', 'url', 'atribucion', 'licenciaUrl'] },
  { rel: 'lib/pueblosOriginarios.ts',    nombre: 'FUENTE_CENSO_2017_PE', salvo: ['label', 'url', 'atribucion', 'licenciaUrl'] },
  { rel: 'lib/pueblosOriginarios.ts',    nombre: 'FUENTE_CENSO_2022_BR', salvo: ['label', 'url', 'atribucion', 'licenciaUrl'] },
  { rel: 'lib/pueblosOriginarios.ts',    nombre: 'FUENTE_CENSO_2020_MX', salvo: ['label', 'url', 'atribucion', 'licenciaUrl'] },
  { rel: 'lib/pueblosOriginarios.ts',    nombre: 'FUENTE_CENSO_2018_GT', salvo: ['label', 'url', 'atribucion', 'licenciaUrl'] },
  // De los países que entran sólo con la cifra nacional se traduce lo que
  // escribimos nosotros. La pregunta, el nombre del operativo y la frase que
  // exige Statistics Canada son citas y quedan como se publicaron.
  { rel: 'lib/pueblosOriginariosNacional.ts', nombre: 'PAISES_NACIONAL',
    salvo: ['iso2', 'alias', 'organismo', 'organismoSigla', 'operativo', 'pregunta', 'porcentajePublicado', 'label', 'url', 'permiso', 'atribucionExigida'] },
  { rel: 'lib/unidades.ts',              nombre: 'volumenEnLitros' },
  { rel: 'lib/hidraulica.ts',            nombre: 'CAUDAL_UNIDADES' },
  { rel: 'lib/ecorregiones.ts',          nombre: 'ATRIBUCION_RESOLVE' },
  { rel: 'lib/exportar.ts',              nombre: 'nombreDeMojon' },
  { rel: 'lib/represasGuardadas.ts',     nombre: 'nombreLibre' },
  { rel: 'lib/cuencasGuardadas.ts',      nombre: 'nombreLibre' },
  { rel: 'lib/captacion.ts',             nombre: 'nuevaSuperficieDefault' },
  { rel: 'lib/captacion.ts',             nombre: 'nuevaConsumoDefault' },
  { rel: 'lib/modulacion.ts',            nombre: 'BANDAS_USO' },
  { rel: 'lib/modulacion.ts',            nombre: 'USO_ANUALES' },
  { rel: 'lib/saludCalculo.ts',          nombre: 'NOMBRE_OBRA' },
  { rel: 'lib/alero.ts',                 nombre: 'ALERO_NO_ES_AISLACION' },
  { rel: 'lib/cauceEmpastado.ts',        nombre: 'RETARDANCIA_TEXTO' },
  { rel: 'lib/cauceEmpastado.ts',        nombre: 'COBERTURAS_CAUCE' },
  { rel: 'lib/ecorregiones.ts',          nombre: 'BIOMAS_RESOLVE' },
  { rel: 'lib/climaExtremos.ts',         nombre: 'METODO_TORMENTA' },
  { rel: 'lib/climaFuturo.ts',           nombre: 'ADVERTENCIAS' },
  { rel: 'lib/climaFuturo.ts',           nombre: 'HORIZONTE' },
  { rel: 'lib/climaFuturo.ts',           nombre: 'consecuenciasDe' },
  { rel: 'lib/rocaMadre.ts',             nombre: 'ROCA_NO_ES_MATERIAL_PARENTAL' },
  { rel: 'lib/rocaMadre.ts',             nombre: 'ROTULO_CONFIANZA' },
  { rel: 'lib/rocaMadre.ts',             nombre: 'FUENTE_MACROSTRAT' },
  // 2d-19 · la cuenca de aporte. Las diez coberturas de la tabla 9-1 del
  // NEH-630 con las que se elige el CN a mano, y las dos razones del factor
  // de ajuste del tc, que vivían adentro de `ajusteKirpich`.
  { rel: 'lib/cuenca.ts',                nombre: 'COBERTURAS' },
  { rel: 'lib/cuenca.ts',                nombre: 'RAZON_AJUSTE_TC' },
  // La línea de una cuenca archivada. Era un template literal armado al
  // correr —o sea, inexistente para el catálogo— y ahora es una plantilla.
  { rel: 'lib/cuencasGuardadas.ts',      nombre: 'RESUMEN_CUENCA' },
  // 2d-20 · la alcantarilla. `AVISOS` son plantillas del contrato `Aviso`, y
  // las marcas sin valor y los avisos que ninguna rama alcanza los mira
  // `tests/unit/aguas/alcantarillaIdioma.test.ts`. `BOCAS` son las ocho bocas
  // de la tabla A.1 de HDS-5 con su nota de obra: el `id` y los coeficientes
  // no se tocan, se traduce el nombre y la nota.
  { rel: 'lib/alcantarilla.ts',          nombre: 'AVISOS' },
  { rel: 'lib/alcantarilla.ts',          nombre: 'BOCAS' },
  // 2d-21 · la pestaña de Keyline. Tres motores que escribían oraciones
  // terminadas y ahora devuelven plantillas del contrato `Aviso`: los criterios
  // de la geometría, el patrón dibujado y la validación surco por surco. Las
  // marcas sin valor y los avisos que ninguna rama alcanza los mira
  // `tests/unit/diseno/keylineIdioma.test.ts`.
  { rel: 'lib/keylineGeometria.ts',      nombre: 'AVISOS' },
  { rel: 'lib/keyline.ts',               nombre: 'AVISOS' },
  { rel: 'lib/validacionPatron.ts',      nombre: 'AVISOS' },
  // Y las cuatro tablas de la pantalla. Viven en el componente porque llevan
  // la clase de Tailwind al lado del rótulo —el compilador sólo ve strings
  // literales— y se traducen donde se imprimen, no donde se declaran: el
  // traductor es un hook y una tabla del módulo no puede llamarlo.
  { rel: 'components/KeylinePanel.tsx',            nombre: 'VEREDICTO' },
  { rel: 'components/KeylinePanel.tsx',            nombre: 'ERRORES' },
  { rel: 'components/ValidacionPatronBloque.tsx',  nombre: 'FILA', salvo: ['clase'], todo: true },
  { rel: 'components/ValidacionPatronBloque.tsx',  nombre: 'DESTINO' },
  // 2d-23 · el camellón. `AVISOS` son las plantillas del contrato
  // `AvisoCalculo`; `FALTA` son las tres cláusulas de lo que falta, que son
  // rótulos de una lista y vuelven a pasar por el traductor desde el borde; y
  // `NOTAS` son las tres redacciones de la nota de la banda, que no es un
  // aviso sino el resultado de `bandaCamellon`. Las marcas sin valor y las
  // ramas que nadie alcanza las mira
  // `tests/unit/aguas/avisoCalculoIdioma.test.ts`.
  { rel: 'lib/camellon.ts',              nombre: 'AVISOS' },
  { rel: 'lib/camellon.ts',              nombre: 'FALTA' },
  { rel: 'lib/camellon.ts',              nombre: 'NOTAS' },
  // 2d-24 · los cuatro motores que imprime el bloque de confianza del
  // cálculo: la salud de cada análisis, la hidrología del predio, el cauce
  // empastado y lo que el suelo expansivo le hace a las entregas de papel.
  // Las cuatro son plantillas del contrato `AvisoCalculo` desde la 2d-22, y
  // las marcas sin valor y las ramas que nadie alcanza las mira
  // `tests/unit/aguas/avisoCalculoIdioma.test.ts`.
  { rel: 'lib/saludCalculo.ts',          nombre: 'AVISOS' },
  { rel: 'lib/hidrologiaPredio.ts',      nombre: 'AVISOS' },
  { rel: 'lib/cauceEmpastado.ts',        nombre: 'AVISOS' },
  { rel: 'lib/sueloEnElPapel.ts',        nombre: 'AVISOS' },
  // Y las tres cosas que se pueden medir con un DEM —un predio, una
  // cuenca, un espejo de agua—. No son un aviso: llenan la marca
  // `{objeto}` de `demGrueso` y viajan en `rotulos`, así que se traducen
  // en el borde. Las tres son de dos o tres palabras en minúscula y
  // `esProsa` no las puede ver: las nombra una por una
  // `tests/unit/aguas/avisoCalculoIdioma.test.ts`.
  { rel: 'lib/hidrologiaPredio.ts',      nombre: 'OBJETO' },
  // 2d-25 · la estructura de una cortina rompevientos: tres estratos con su
  // rango de altura y lo que cada uno hace en la barrera. No son un aviso ni
  // un rótulo de menú: son el contenido de una lista que el panel imprime, y
  // se traducen en el borde porque la tabla es de módulo y no puede llamar al
  // traductor. Las mira `tests/unit/diseno/cortinasIdioma.test.ts`.
  { rel: 'lib/cortinas.ts',              nombre: 'ESTRATOS_CORTINA' },
  // 2d-26 · la sombra para el ganado. `AVISOS` son plantillas, como las del
  // balance, el sol, la bioconstrucción y los criterios de obra: en este motor
  // son casi todo el resultado, porque la mitad de lo que averiguó es que un
  // número **no** existe publicado —no hay radio de uso de la sombra, no hay
  // fila de oveja, no hay una tabla de superficie sino tres que no coinciden— y
  // eso no se dice con una cifra.
  //
  // `MAPA_CATEGORIA` entra por sus notas, que son el juicio de por qué una
  // categoría del rodeo se lee en tal fila publicada; viajan adentro de un
  // aviso como rótulo. Los `id` de fila no entran: se guardan.
  //
  // `UMBRAL_NOMBRE` es el nombre de la categoría de umbral, que la pantalla
  // imprime y un aviso lleva adentro. Lo que **no** entra acá son las seis
  // citas `FUENTE_*`: una cita se busca por el nombre con el que se publicó.
  // Los dos rótulos de orientación —«norte-sur», «este-oeste»— tampoco pueden
  // entrar, porque minúscula con guión y sin acento es indistinguible de un
  // `id` para este guardia: los nombra
  // `tests/unit/diseno/sombraGanadoIdioma.test.ts`.
  { rel: 'lib/sombraGanado.ts',          nombre: 'AVISOS' },
  { rel: 'lib/sombraGanado.ts',          nombre: 'MAPA_CATEGORIA' },
  { rel: 'lib/sombraGanado.ts',          nombre: 'UMBRAL_NOMBRE' },
  // 2d-27 · el calendario agroclimático. Los `AVISOS` de los tres motores son
  // plantillas, como los del balance y los del alero; el resto son tablas de
  // rótulos cuya clave es el dato —el `id` de la familia, la banda de frío, el
  // rol de la especie— y por eso la traducción pasa donde se dibuja.
  //
  { rel: 'lib/calendario.ts',            nombre: 'AVISOS' },
  { rel: 'lib/calendario.ts',            nombre: 'FAMILIAS' },
  { rel: 'lib/calendario.ts',            nombre: 'CULTIVOS_KC' },
  { rel: 'lib/horasFrio.ts',             nombre: 'LABEL_BANDA_FRIO' },
  { rel: 'lib/horasFrio.ts',             nombre: 'LECTURA_FRIO' },
  { rel: 'lib/fotoperiodo.ts',           nombre: 'AVISOS' },
  { rel: 'lib/especies.ts',              nombre: 'AVISOS' },
  { rel: 'lib/especies.ts',              nombre: 'LABEL_ROL' },
  // 2d-28 · las 109 especies del catálogo, con su nombre y su nota. Es el
  // bloque más grande de esta lista —218 rótulos— y el primero que necesita
  // `salvo`: el binomio latino y las clases Köppen de cada entrada son dato.
  // Lo que el guardia no puede ver de acá —el orden alfabético, que se calcula
  // sobre el nombre ya traducido, y las trampas de vocabulario brasileñas— lo
  // mira `tests/unit/diseno/especiesIdioma.test.ts`.
  { rel: 'lib/especies.ts',              nombre: 'ESPECIES',
    salvo: ['cientifico', 'koppen'] },
  // 2d-29 · la manguera móvil y las trampas de aire. Los dos `AVISOS` son
  // plantillas del contrato `Aviso`, como los de la alcantarilla y los tres
  // de Keyline. Las marcas sin valor y los avisos que ninguna rama alcanza
  // los mira `tests/unit/aguas/mangueraVentosasIdioma.test.ts`.
  { rel: 'lib/manguera.ts',              nombre: 'AVISOS' },
  { rel: 'lib/ventosas.ts',              nombre: 'AVISOS' },
  // Los cinco rótulos del motivo de cada ventosa. El motor devuelve un
  // identificador —`punto_alto`— y el rótulo se traduce donde se imprime.
  { rel: 'components/MangueraVentosasBloque.tsx', nombre: 'ROTULO_MOTIVO' },
  { rel: 'components/CalendarioPanel.tsx', nombre: 'APTITUD_NOMBRE' },
  { rel: 'components/CalendarioPanel.tsx', nombre: 'LEYENDA' },
  // 2d-30 · la cobertura del suelo. `AVISOS` son plantillas del contrato
  // `Aviso`, como las de la alcantarilla y las tres de Keyline; las marcas sin
  // valor y los avisos que ninguna rama alcanza los mira
  // `tests/unit/diseno/coberturaIdioma.test.ts`.
  //
  // `CLASES_WC` son las once clases de ESA WorldCover con el nombre de la
  // clasificación: la **clave** es el `valor` numérico, que se guarda en el
  // proyecto y con el que tres módulos indexan, así que lo que se traduce es
  // el nombre y se traduce en el borde. El `color` y el `grupo` son dato y no
  // hace falta declararlos con `salvo`: un `#006400` y un `vegetacion` no son
  // prosa para este guardia.
  //
  // Son **la** tabla de las once clases desde la 2d-31: `lib/hidrologiaPredio`
  // tenía su propia copia con tres nombres más cortos y ahora lee de acá, así
  // que el catálogo paga once entradas para once clases y la misma clase se
  // escribe igual en los cuatro paneles que la nombran.
  { rel: 'lib/cobertura.ts',             nombre: 'AVISOS' },
  { rel: 'lib/cobertura.ts',             nombre: 'CLASES_WC' },
  // 2d-35 · las doce tablas del manual de uso. Es el bloque indirecto más
  // grande de la app: 4.678 palabras contra las 923 de la página que las
  // dibuja, que es exactamente por qué traducir sólo la página habría dejado
  // un marco portugués alrededor de un manual castellano.
  //
  // No es un motor: es contenido editorial que se evalúa al importar el
  // módulo, y por eso vale el mismo contrato que el riel y las plantillas de
  // los avisos —el castellano es la clave y la página cierra con `t()`—.
  //
  // `salvo` en dos lugares. En `DEM_PARA_IMPORTAR` el campo `fuente` es el
  // nombre del producto de cada instituto —`IGN — MDE-Ar, 5 m`,
  // `INGV — TINITALY, 10 m`—, que por el §4.2 no se traduce nunca; el `pais`
  // y el `donde` sí. En `CAPTURAS` el `archivo` es el nombre del `.webp` y lo
  // que se lee es el `alt`, que es lo que escucha un lector de pantalla.
  //
  // `ROTULO_HERRAMIENTA` no agrega ni una entrada al catálogo: son los
  // treinta y cinco rótulos del riel, que ya estaban desde la 2b. Está
  // declarado igual, y eso es el punto: si mañana la guía le cambia el
  // nombre a una herramienta, el guardia pide la traducción del nombre
  // nuevo en vez de dejar que la guía y el mapa digan dos cosas.
  { rel: 'lib/guia.ts',                  nombre: 'PERFILES' },
  { rel: 'lib/guia.ts',                  nombre: 'PELDANOS' },
  { rel: 'lib/guia.ts',                  nombre: 'PRIMEROS_PASOS' },
  { rel: 'lib/guia.ts',                  nombre: 'ROTULO_HERRAMIENTA' },
  { rel: 'lib/guia.ts',                  nombre: 'HERRAMIENTAS' },
  { rel: 'lib/guia.ts',                  nombre: 'REGLAS_DE_LECTURA' },
  { rel: 'lib/guia.ts',                  nombre: 'LIMITES' },
  { rel: 'lib/guia.ts',                  nombre: 'SINTOMAS' },
  { rel: 'lib/guia.ts',                  nombre: 'GLOSARIO' },
  { rel: 'lib/guia.ts',                  nombre: 'ROTULO_FEATURE' },
  { rel: 'lib/guia.ts',                  nombre: 'TERRITORIO_DEM' },
  { rel: 'lib/guia.ts',                  nombre: 'DEM_PARA_IMPORTAR',
    salvo: ['fuente'] },
  { rel: 'lib/guia.ts',                  nombre: 'CAPTURAS',
    salvo: ['archivo'] },
  // Y las dos tablas que son de la página y no del contenido: los diez
  // atajos de la barra de secciones y las seis secciones que imprime el
  // informe. La segunda estaba escrita como un arreglo anónimo adentro del
  // JSX y se sacó arriba para poder declararla: una tabla de rótulos metida
  // en un `.map()` es, para este guardia, doce literales sueltos que nadie
  // declaró —y así los acusó—.
  { rel: 'app/guia/page.tsx',            nombre: 'SECCIONES' },
  { rel: 'app/guia/page.tsx',            nombre: 'SECCIONES_DEL_INFORME' },
  // 26/12/2026 · lo que se dice cuando algo falla. Cada motor que lee un
  // servicio o un archivo tiene su tabla, y `lib/falla.ts` las que comparten.
  { rel: 'lib/falla.ts',                  nombre: 'FALLAS_DE_RED' },
  { rel: 'lib/falla.ts',                  nombre: 'FALLAS_RELIEVE' },
  { rel: 'lib/clima.ts',                  nombre: 'FALLAS_CLIMA' },
  { rel: 'lib/clima.ts',                  nombre: 'MOTIVOS_KOPPEN', todo: true },
  { rel: 'lib/cobertura.ts',              nombre: 'FALLAS_COBERTURA' },
  { rel: 'lib/entorno.ts',                nombre: 'FALLAS_ENTORNO' },
  { rel: 'lib/suelos.ts',                 nombre: 'FALLAS_SUELO' },
  { rel: 'lib/wayback.ts',                nombre: 'FALLAS_WAYBACK' },
  { rel: 'lib/geotiffUbicacion.ts',       nombre: 'FALLAS_GEOTIFF' },
  { rel: 'lib/demImport.ts',              nombre: 'AVISOS_DEM' },
  { rel: 'hooks/useRelievePropio.ts',     nombre: 'AVISOS_RELIEVE_PROPIO' },
  { rel: 'lib/represa.ts',                nombre: 'AVISOS_RELIEVE_REPRESA' },
  { rel: 'lib/importar.ts',               nombre: 'FALLAS_IMPORTAR' },
  { rel: 'lib/proyectos.ts',              nombre: 'FALLAS_PROYECTO' },
  { rel: 'lib/caminos.ts',                nombre: 'fetchPerfilElevacion' },
  { rel: 'lib/shaders.ts',                nombre: 'fetchShader' },
  { rel: 'lib/suscribir.ts',              nombre: 'iniciarCheckout' },
  { rel: 'lib/suscribir.ts',              nombre: 'darDeBajaSuscripcion' },
  { rel: 'lib/pronosticoServidor.ts',     nombre: 'PLANTILLAS_PRONOSTICO_SERVIDOR' },
  { rel: 'lib/sateliteServidor.ts',       nombre: 'PLANTILLAS_SATELITE' },
  { rel: 'lib/ecorregionServidor.ts',     nombre: 'PLANTILLAS_ECORREGION' },
  { rel: 'lib/asientos.ts',               nombre: 'PLANTILLAS_ASIENTO' },
  { rel: 'lib/mapa/cerrarDibujo.ts',      nombre: 'PLANTILLAS_NO_CIERRA' },
  { rel: 'lib/mapa/cerrarDibujo.ts',      nombre: 'NOMBRE_FORMA' },
  { rel: 'lib/auth/apiGuard.ts',          nombre: 'PLANTILLAS_GUARDIA' },
  { rel: 'app/api/geologia/route.ts',     nombre: 'SIN_DATO_DEL_MAPA' },
  // Los errores del pago los escribe la otra app y los muestra ésta.
  { rel: '../web/app/api/terreno/checkout/route.ts', nombre: 'NO_SE_INICIO' },
  // La puerta pública y el asistente.
  { rel: 'lib/prediagnostico.ts',         nombre: 'PLANTILLAS_PREDIAGNOSTICO' },
  { rel: 'lib/prediagnostico.ts',         nombre: 'FUENTES_PREDIAGNOSTICO' },
  { rel: 'components/AsistenteDelAgua.tsx', nombre: 'NOMBRE_MODULO', todo: true },
  // Los motores de los paneles. Las citas y las clases de color no se piden.
  { rel: 'lib/electrificador.ts',         nombre: 'PLANTILLAS_ELECTRIFICADOR' },
  { rel: 'lib/electrificador.ts',         nombre: 'VOLTAJE_PUNTA', salvo: ['fuente'] },
  { rel: 'lib/electrificador.ts',         nombre: 'ALAMBRES' },
  { rel: 'lib/electrificador.ts',         nombre: 'BANDAS_VEGETACION', salvo: ['textual'] },
  { rel: 'lib/carbono.ts',                nombre: 'PRACTICAS' },
  { rel: 'lib/contextoActual.ts',         nombre: 'PLANTILLAS_CONTEXTO_ACTUAL' },
  { rel: 'lib/contextoActual.ts',         nombre: 'RECURSO', todo: true },
  { rel: 'lib/contextoActual.ts',         nombre: 'FUENTE_ENERGIA', todo: true },
  { rel: 'lib/contextoActual.ts',         nombre: 'SUBESTACION', todo: true },
  { rel: 'lib/contextoActual.ts',         nombre: 'SUSTANCIA', todo: true },
  { rel: 'lib/contextoActual.ts',         nombre: 'CULTIVO', todo: true },
  { rel: 'lib/contextoActual.ts',         nombre: 'CONTENIDO', todo: true },
  { rel: 'lib/contextoActual.ts',         nombre: 'clasificar', salvo: ['clase'] },
  { rel: 'lib/entorno.ts',                nombre: 'IUCN_LABEL' },
  { rel: 'lib/entorno.ts',                nombre: 'REINOS' },
  { rel: 'lib/entorno.ts',                nombre: 'FUENTE_ENTORNO' },
  { rel: 'lib/estaciones.ts',             nombre: 'FECHAS_CLAVE_SUR' },
  { rel: 'lib/estaciones.ts',             nombre: 'FECHAS_CLAVE_NORTE' },
  { rel: 'lib/estaciones.ts',             nombre: 'FECHAS_CLAVE_TROPICO' },
  { rel: 'lib/objetosSombra.ts',          nombre: 'PRESETS_OBJETO' },
  { rel: 'lib/aptitud.ts',                nombre: 'LABELS_APTITUD' },
  { rel: 'components/AptitudPanel.tsx',   nombre: 'DESCRIPCION_APTITUD' },
  { rel: 'components/EscalaPermanenciaPanel.tsx', nombre: 'FACTORES' },
  { rel: 'lib/vaso.ts',                   nombre: 'PLANTILLAS_VASO' },
  { rel: 'lib/represaDiseno.ts',          nombre: 'PLANTILLAS_PENDIENTE_VERTEDERO' },
  { rel: 'lib/ladoDeObra.ts',             nombre: 'PLANTILLAS_LADO_VERTEDERO' },
  { rel: 'lib/ladoDeObra.ts',             nombre: 'PLANTILLAS_LADO_MURO' },
  { rel: 'components/VertederoBloque.tsx', nombre: 'APTITUD' },
  { rel: 'components/VertederoBloque.tsx', nombre: 'CORTE' },
  { rel: 'lib/grillaElevacion.ts',        nombre: 'CREDITO_RELIEVE' },
  { rel: 'lib/topografia.ts',             nombre: 'PLANTILLA_RESOLUCION' },
  { rel: 'lib/captacion.ts',              nombre: 'TIPOS_SUPERFICIE' },
  { rel: 'lib/captacion.ts',              nombre: 'CONSUMO_REFS' },
  { rel: 'lib/captacion.ts',              nombre: 'PLANTILLAS_CAPTACION' },
  { rel: 'lib/sectores.ts',               nombre: 'TIPOS_SECTOR' },
  { rel: 'lib/sectores.ts',               nombre: 'PLANTILLAS_SECTOR' },
  { rel: 'lib/zonificacion.ts',           nombre: 'CATEGORIAS_ZONA' },
  { rel: 'lib/cuencaHidro.ts',            nombre: 'scorearViviendas' },
  { rel: 'lib/cuencaHidro.ts',            nombre: 'CRUCE', salvo: ['icono'], todo: true },
  { rel: 'lib/riego.ts',                  nombre: 'PLANTILLAS_RIEGO' },
  { rel: 'lib/riego.ts',                  nombre: 'CULTIVOS' },
  { rel: 'lib/riego.ts',                  nombre: 'SISTEMAS' },
  { rel: 'lib/riego.ts',                  nombre: 'FORMAS_DE_LLEGAR' },
  { rel: 'lib/riego.ts',                  nombre: 'SUELOS_DE_ACEQUIA' },
  { rel: 'lib/riego.ts',                  nombre: 'LARGOS_DE_ACEQUIA' },
  { rel: 'lib/aguaGanado.ts',             nombre: 'PUBLICADO' },
  { rel: 'lib/economia.ts',               nombre: 'RENGLONES_DEL_PROYECTO' },
  { rel: 'lib/economia.ts',               nombre: 'PRECIOS_DE_REFERENCIA' },
  { rel: 'lib/economia.ts',               nombre: 'CATEGORIA_SIN_CLASIFICAR', todo: true },
  // Lo que la app pone en el plano: nace con `t()` y desde ahí es del proyecto.
  { rel: 'lib/bloques.ts',                nombre: 'GRUPOS_BLOQUE' },
  { rel: 'lib/bloques.ts',                nombre: 'BLOQUES' },
  { rel: 'lib/elementos.ts',              nombre: 'GRUPOS_ELEMENTO' },
  { rel: 'lib/elementos.ts',              nombre: 'ELEMENTOS' },
  { rel: 'lib/capasUsuario.ts',           nombre: 'PLANTILLA_KEYLINE' },
  { rel: 'lib/capasUsuario.ts',           nombre: 'NOMBRE_DEFAULT' },
  // 28/12/2026 · los motores que escribian prosa. Se declara la funcion entera
  // donde las oraciones nacen adentro de ella y no en una tabla: sus claves son
  // plantillas del contrato `Aviso`, o texto pelado que se lee con
  // `avisoGuardado`. Las marcas sin dato las mira `marcasConValor.test.ts`.
  //
  // El forraje y el ganado.
  { rel: 'lib/forrajeCorte.ts',           nombre: 'EL_PESO_VERDE_NO_SE_CONVIERTE' },
  { rel: 'lib/forrajeCorte.ts',           nombre: 'evaluarCorte' },
  { rel: 'lib/forrajeCorte.ts',           nombre: 'AVISO_ETO' },
  { rel: 'lib/forrajeCorte.ts',           nombre: 'AVISO_CALENTAMIENTO' },
  { rel: 'lib/forrajeCorte.ts',           nombre: 'ypDelCorte' },
  { rel: 'lib/forrajeAnios.ts',           nombre: 'AVISO_DE_LA_CADENA' },
  { rel: 'lib/forrajeAnios.ts',           nombre: 'AVISO_DEL_ANIO_SECO' },
  { rel: 'lib/forrajeAnios.ts',           nombre: 'AVISO_DEL_INVIERNO' },
  { rel: 'lib/forrajeAnios.ts',           nombre: 'AVISO_DE_LA_VENTANA' },
  { rel: 'lib/forrajeAnios.ts',           nombre: 'indicesPorAnio' },
  { rel: 'lib/aguaDelPerfil.ts',          nombre: 'AVISO_AGUA_INICIAL' },
  // De esta tabla se muestra una sola; las otras cuatro documentan el motor.
  { rel: 'lib/aguaDelPerfil.ts',          nombre: 'ADVERTENCIAS_AGUA_DEL_PERFIL',
    salvo: ['una_humedad_para_dos_capas', 'la_superficie_no_baja_a_seco',
      'textura_sin_identificar', 'sin_humedad_de_suelo'] },
  { rel: 'lib/escurrimientoForraje.ts',   nombre: 'AVISO_ESCURRIMIENTO' },
  { rel: 'lib/eoJensenHaise.ts',          nombre: 'AVISO_EO_JENSEN_HAISE' },
  { rel: 'lib/actividadRadicular.ts',     nombre: 'AVISO_ACTIVIDAD_RADICULAR' },
  { rel: 'lib/forrajeBalance.ts',         nombre: 'ADVERTENCIAS' },
  { rel: 'lib/forrajeMedido.ts',          nombre: 'ADVERTENCIAS_YP' },
  { rel: 'lib/miamiModel.ts',             nombre: 'nppMiami' },
  { rel: 'lib/miamiModel.ts',             nombre: 'contrastarForraje' },
  { rel: 'lib/produccion.ts',             nombre: 'ESCALERA_SE_EQUIVOCA', salvo: ['fuente'] },
  { rel: 'lib/produccion.ts',             nombre: 'forrajeDeLaEscalera' },
  { rel: 'lib/produccion.ts',             nombre: 'forrajeDeCobertura' },
  { rel: 'lib/pastoreo.ts',               nombre: 'calcularPastoreo' },
  { rel: 'lib/manejos.ts',                nombre: 'ROTULO_PASTURA', todo: true },
  { rel: 'lib/manejos.ts',                nombre: 'DESCANSO_PUBLICADO', salvo: ['textual', 'nombre'] },
  { rel: 'lib/manejos.ts',                nombre: 'diagnosticoPastura' },
  { rel: 'lib/manejos.ts',                nombre: 'ALTURAS_PASTOREO', salvo: ['ejemplos'] },
  { rel: 'lib/manejos.ts',                nombre: 'menuDeManejos' },
  { rel: 'lib/manejos.ts',                nombre: 'etapasIntensificacion' },
  // El muro, el vaso y el vertedero. Las oraciones no hace falta declararlas:
  // de los que arman un `Aviso` se ocupa `marcasConValor.test.ts`.
  { rel: 'lib/represaDiseno.ts',          nombre: 'TABLA_TALUDES_AH590' },
  { rel: 'lib/represaDiseno.ts',          nombre: 'TABLA_PROFUNDIDAD_UTIL_AH590', salvo: ['banda'] },
  { rel: 'lib/represaDiseno.ts',          nombre: 'RAZON_DEL_ESPEJO_SOMERO' },
];

// `MESES_CORTOS` de `lib/balanceHidrico.ts` **no** se puede declarar acá, y
// vale saber por qué: son los doce meses enteros y en minúscula —«enero»,
// «febrero»—, y `esProsa` descarta cualquier literal que sea una sola palabra
// en minúscula sin acento, porque de otro modo entrarían todos los `id` y
// todos los discriminantes del repo. `MESES` de `lib/clima.ts` pasa porque los
// abreviados van con mayúscula.
//
// Es un límite de esta red, no una excepción: la red de esos doce está en
// `tests/unit/clima/balanceIdioma.test.ts`, que los recorre uno por uno. La
// regla general: **cuando el guardia no puede ver un rótulo, hay que
// nombrarlo en un test.**

/**
 * Entradas que en portugués se escriben igual que en castellano.
 *
 * Declararlas una por una tiene sentido mientras son oraciones: una oración
 * idéntica a su clave es, casi siempre, una que se olvidaron de traducir. Para
 * los rótulos de una o dos palabras la regla deja de servir —«Clima», «Solar»,
 * «Zonas», «Texto» y otros cincuenta se escriben igual en los dos idiomas— y
 * declararlos uno por uno convertiría el test en una lista sin información. De
 * ahí el corte en tres palabras: abajo de eso la coincidencia es normal.
 *
 * Y las palabras se cuentan después de sacar las marcas y los símbolos, porque
 * si no `'{puntos} pts / mín {minimo}'` y `' · {ha} ha'` parecen oraciones de
 * cuatro palabras cuando no tienen ninguna que traducir.
 */
const PALABRAS_PARA_SOSPECHAR = 3;

function palabrasTraducibles(texto: string): number {
  return texto
    .replace(/\{[a-zA-Z][a-zA-Z0-9_]*\}/g, ' ')
    .split(/\s+/)
    .filter((p) => (p.match(/[a-zA-ZáéíóúñÁÉÍÓÚÑ]/g) ?? []).length >= 2).length;
}

/**
 * Entradas donde un nombre de plan aparece sin ser el plan.
 *
 * El test de abajo exige que «Profesional» sobreviva a la traducción porque
 * es uno de los cuatro planes del catálogo. «Plano Profesional» es el grupo
 * de capas del plano —rótulos, cotas, curvas— y ahí «profesional» es un
 * adjetivo: en portugués es «Prancha profissional» y tiene que poder serlo.
 *
 * Se declara una por una a propósito. «Personal» y «Profesional» son
 * adjetivos corrientes además de nombres de plan, así que esta lista va a
 * crecer; cada vez que crece hay que mirar si de verdad no es el plan, que es
 * exactamente el trabajo que el test existe para forzar.
 */
const NO_SON_EL_PLAN = new Set([
  'Plano Profesional',
  // El nombre de un estudio de arquitectura, de ejemplo.
  'Ej: Estudio Regenera / Ing. Ana Pérez',
]);

const IGUALES_A_PROPOSITO = new Set([
  // 28/12/2026 · un aparato de riego cuyas palabras son las mismas.
  'Aspersor de impacto 1500 L/h',
  // 30/12/2026 · una forma de llevar el agua que se dice igual.
  'Por canal revestido',
  // 28/12/2026 · dos nombres de pastura que se escriben igual.
  'tropical',
  'leguminosa',
  'Leguminosas de porte alto',
  // 28/12/2026 · los botones de importar, que son tres formatos detrás de un
  // verbo que se escribe igual, y la paleta de comandos.
  'Abrir KML / KMZ / CSV',
  'Importar KML / KMZ / CSV',
  'Paleta de comandos',
  // Una superficie y su cultivo: «para» y «de» son las mismas en portugués.
  'para {ha} ha de {cultivo}',
  // El rótulo de la cotización en el presupuesto: las tres palabras se
  // escriben igual en los dos idiomas.
  'Pesos por dólar',
  // El texto alternativo de una foto de la bitácora: las tres palabras se
  // escriben igual en los dos idiomas.
  'Foto de campo',
  // Una fuente: el producto y la cita, con «índice» en el medio.
  'Copernicus Sentinel-2 L2A, índice NDWI (McFeeters, 1996)',
  // 26/12/2026 · nueve rótulos que se escriben con las mismas letras en
  // portugués. Se leyeron uno por uno.
  'Clima, por aridez',
  'Mercado Pago · Argentina (AR$)',
  'PayPal · Internacional (USD)',
  'Perfil sobre {relieve} — orientativo.',
  'Potencial de captura',
  'Calcular horas de sol',
  'Corredor de fauna',
  'Horticultura intensiva, aromáticas, flores',
  'Tanque de reserva',
  // 2d-38d · el título de la tercera entrega de papel. «Master plan» ya es un
  // préstamo del inglés en los dos idiomas y «por etapas» se escribe igual.
  'Master plan por etapas',
  // 2d-38a · dos cabeceras del CSV de la planilla. En portugués no cambia
  // ninguna palabra: intervalo, entre, estacas, cota, de, gabinete y el
  // símbolo del metro se escriben igual. «Taludes (H:1V)» y «Avisos» son lo
  // mismo y no llegan a tres palabras, así que el test ni las mira.
  'Intervalo entre estacas (m)',
  'Cota de gabinete (m)',
  // 2d-37 · tres nombres de producto de la tabla de modelos de elevación. Un
  // organismo cartográfico se nombra como se llama —`IGN`, `AHN`— y el nombre
  // de su producto también, igual que una ley o una norma: traducir «IGN
  // España MDT» a «IGN Espanha MDT» nombraría algo que no existe. Las otras
  // siete entradas de la tabla no están acá porque no llegan a tres palabras
  // y el test ni las mira; la única que es prosa, «DEM propio», se traduce.
  // Y desde el 31/12/2026, el de Uruguay.
  'IGN RGE ALTI',
  'IGN España MDT',
  'IDE Uruguay MDT',
  'AHN Países Bajos',
  // 2d-35 · seis del manual de uso. Las cuatro primeras son listas de lo que
  // una herramienta produce o de lo que un plan incluye, y están hechas de
  // palabras que el portugués escribe igual —arco, solar, horas, mapa,
  // sombras, zonas, manejo, permacultura, índice, aridez, manual, uso—; lo
  // único que cambiaría es la preposición, y «de» es «de».
  'Manual de uso',
  'Zonas de permacultura',
  'arco solar · horas de sol',
  'mapa de sombras',
  'zonas de manejo',
  'Índice de aridez',
  // 2d-18 · tres rótulos del análisis de suelo donde no queda
  // ninguna palabra que cambie: la zona radicular y el perfil total se
  // escriben igual en portugués, y «grupo hidrológico» también, con la
  // sigla del método del SCS adentro.
  '0–100 cm · zona radicular',
  '0–200 cm · perfil total',
  'Grupo hidrológico (SCS)',
  // 2d-17 · el estado sin perfil de la red de servicios. Las cuatro
  // palabras se escriben igual en portugués —perfil, insuficiente, para,
  // calcular—, así que la entrada queda idéntica a su clave sin ser un
  // olvido.
  'Perfil insuficiente para calcular.',
  'Mínimo 8 caracteres',
  'Enter finaliza · Esc cancela',
  'Modo ortogonal 90° (F8)',
  'Escala gráfica aproximada',
  'Paleta de comandos (Ctrl+K)',
  // Una cita: el nombre del mapa, sus autores y el período. El marco —«Mapa
  // de 1 km»— se escribe igual en los dos idiomas y lo de adentro no se
  // traduce nunca, así que la entrada queda idéntica a su clave sin ser un
  // olvido. Está en el catálogo igual: si alguna vez hay francés, el marco
  // cambia.
  'Mapa de 1 km (Beck et al., 1991–2020)',
  // Tres palabras que en portugués se escriben igual: la unidad, la
  // preposición y «excedente». El de al lado sí cambia —el déficit hídrico
  // en portugués se publica como «deficiência»— y por eso no está acá.
  '{mm} mm de excedente',
  // 2d-3 · el sol. Cinco puntas de la rosa portuguesa se escriben igual que
  // en castellano —las que no llevan «leste» ni «sul» adentro— y las otras
  // once cambian, «Estenordeste» a «Lés-nordeste» la primera. Que coincidan
  // es un accidente de las dos lenguas, no una falta de traducción.
  'Norte',
  'norte',
  'Sudeste',
  'Sudoeste',
  'Oeste',
  'Noroeste',
  // «Primavera» y el trimestre de junio a agosto, por lo mismo.
  'Primavera',
  'Jun · Jul · Ago',
  'Jun–Ago',
  // Rótulos cortos y plantillas donde lo único castellano era la marca o una
  // abreviatura que en portugués se escribe igual.
  'Potencial solar: {nivel}',
  'Horas de luz máx.',
  'Horas de luz mín.',
  'Hs luz',
  '{mes}: {horas} h',
  'corte {grados}°',
  'decide {mes} {hora}',
  // 2d-4 · el contexto del predio. Dos encabezados de sección que se
  // escriben igual en los dos idiomas, cada uno por su razón.
  //
  // El argentino, porque las dos palabras que lo componen son idénticas en
  // portugués y la tercera es la sigla del organismo, que es un nombre
  // propio.
  'Comunidades registradas · INAI',
  // El brasileño, porque su castellano **ya estaba en portugués**: nombra el
  // cuadro del IBGE con el título que el IBGE le puso. Está en el catálogo
  // igual, y no declarado como nombre propio, porque es una oración de
  // pantalla: el día que haya inglés hay que decidir qué dice ahí, y una
  // entrada ausente no obliga a decidir nada.
  'População indígena · Censo 2022 · Brasil',
  // Y el del informe, que es el mismo cuadro del IBGE nombrado igual: el
  // informe lo escribe con el período y el país entre paréntesis en vez de
  // con separadores, porque ahí es un encabezado de sección y no un chip.
  'População indígena (Censo 2022, Brasil)',
  // 2d-34 · seis renglones del informe donde no queda ninguna palabra que
  // cambie. «Mapa de 1 km» y «período» se escriben igual, y lo que los rodea
  // es la cita de Beck et al. y dos años; «período de retorno», «tipos de uso
  // registrados» y «aporte anual estimado» son idénticos en portugués; y las
  // dos últimas son nombres propios de fuentes con una palabra que coincide
  // —«orientativo», «entorno»—. Están en el catálogo igual: el día que haya
  // inglés, cambian.
  'Mapa de 1 km — Beck et al. (2023), período 1991–2020',
  'Período de retorno',
  'tipos de uso registrados',
  'Aporte anual estimado',
  'Clima NASA POWER — orientativo.',
  'GBIF; entorno OpenStreetMap.',
  // 2d-5 · el embalse. El `title` del chip de cada lado: «Lado», «largo» y
  // «cota mínima» se escriben igual en portugués, y lo único que queda es el
  // separador. Está en el catálogo igual: el día que haya inglés, cambia.
  'Lado {n} · {largo} m · cota mínima {cota} m',
  // 2d-7 · la reserva del predio. Siete, y cada una por su motivo.
  //
  // Dos clases de fuente que el portugués escribe igual: la ecocisterna
  // porque es una palabra compuesta de dos que coinciden, y el tanque porque
  // en Brasil también es un tanque. Las otras siete clases sí cambian, y la
  // represa es la que cambia más --barragem--.
  'Ecocisterna',
  'Tanque',
  // Tres encabezados de la tabla del vaciado. Dos son abreviaturas que se
  // cortan en el mismo lugar en los dos idiomas --evaporação e infiltração--
  // y la tercera es la misma palabra.
  'Evap.',
  'Infiltr.',
  'Consumo',
  // El trimestre, por lo mismo.
  'Trimestre',
  // Y una plantilla donde lo único que hay es la marca y la unidad: no queda
  // ninguna palabra para traducir. Está en el catálogo igual, porque el día
  // que haya inglés el litro por minuto se escribe distinto.
  '{caudal} L/min',
  // 2d-9 · el rodeo y la produccion. Nueve, y es la rebanada que mas
  // coincidencias dejó: el vocabulario de la ganadería tiene mucho latin
  // compartido, y varios de estos rótulos son una abreviatura o una marca.
  //
  // Cuatro palabras que las dos lenguas escriben igual.
  'Área:',
  'Déficit anual',
  'Equivalente',
  'Módulos',
  // La aguada se quedó como «aguada» también en portugués —el término
  // brasileño convivía con «bebedouro», que ya se usa para la clase de
  // fuente—, así que el plural y la plantilla del plural coinciden.
  'Aguadas',
  '{n} aguadas',
  // Dos abreviaturas de magnitud que se cortan en el mismo lugar.
  'ETc',
  'Vol. m³',
  // Y una plantilla donde no queda ninguna palabra: la clase de cobertura
  // viaja ya traducida adentro de la marca.
  '{clase} {pct} %',
  // 2d-10 · los criterios de la represa. Una sola: el título de la
  // comparación de candidatos, donde las cuatro palabras —comparar,
  // candidatos, por, cota— se escriben igual en las dos lenguas.
  'Comparar candidatos por cota',
  // 2d-11 · la zonificación guiada. Doce, y seis de ellas son **citas**: las
  // frecuencias de visita de Mollison se muestran textuales en inglés, entre
  // comillas, y una cita no se traduce en ningún idioma. Están en el
  // catálogo igual porque vienen de una tabla declarada, y la entrada
  // idéntica es la forma de decir «esto se queda como está».
  'the house itself',
  'multiple times each day',
  'about once a day',
  'several times a week',
  'monthly or seasonally',
  'not managed at all, but a place to observe and learn from nature',
  // Una clase de retiro ribereño que las dos lenguas escriben igual.
  'mamíferos grandes',
  // La unidad y la medida, que coinciden.
  '1 medida',
  '{cuantas} medidas',
  // El nombre de una técnica que las dos lenguas escriben igual: «cob» es el
  // nombre inglés con el que el IRC la publica y con el que se la conoce
  // también en Brasil, y «adobe monolítico» se escribe igual en portugués.
  'Cob (adobe monolítico)',
  // El CN ponderado: «ponderado», «por» y «cobertura» se escriben
  // igual en portugués, y «CN» es la sigla del método del SCS.
  'CN ponderado por cobertura: {lista}',
  // Y tres plantillas donde no queda ninguna palabra castellana: la marca, el
  // separador y la unidad.
  '{para} · {m} m',
  '{pct} % de {ha} ha',
  '· {aviso}',
  // 2d-33 · el master plan. Nueve, y ninguna es un olvido.
  //
  // Las cuatro especies de ganado se escriben igual en portugués: son latín
  // compartido —bovino, ovino, caprino, equino— y lo que cambia en Brasil es
  // la unidad de carga, no el nombre del animal. Están en el catálogo igual
  // porque el día que haya inglés las cuatro cambian.
  'Bovino',
  'Ovino',
  'Caprino',
  'Equino',
  // Los tres nombres de un elemento ubicado, donde no queda ninguna palabra
  // propia: el rótulo del tipo viaja traducido adentro de `{que}` y el resto
  // es un número y un paréntesis.
  '{que}',
  '{que} {n}',
  '{que} ({ha} ha)',
  // El dimensionado del pastoreo: «cab.» se abrevia igual en los dos idiomas
  // y «EV» no se traduce en ninguno —es la unidad de Cocimano, Lange y
  // Menvielle, y la «UA» brasileña es otra cosa—, así que lo único castellano
  // que había era el nombre de la especie, que ahora viaja como rótulo.
  '{cabezas} cab. {especie} ≈ {ev} EV ÷ {recept} EV/ha = {ha} ha',
  // Y la superficie declarada, donde «ha» y «declaradas» se escriben igual.
  '{ha} ha declaradas',
  // 2d-24 · el renglón del DEM grueso: «de», «m», «para» y «ha» se escriben
  // igual en portugués y lo único con palabras —qué se está midiendo— viaja
  // traducido adentro de `{objeto}`. Está en el catálogo igual: el día que
  // haya inglés, el marco cambia entero.
  'DEM de {res} m para {objeto} de {area} ha',
  // 30/12/2026 · dos encabezados de las tablas del balance hídrico en el
  // informe, que se escriben igual en los dos idiomas.
  'Reserva',
  'Chance',
]);

/**
 * Literales de una pantalla declarada que **no** pasan por `t()`, a propósito.
 *
 * Cada uno tiene un motivo y el motivo importa más que la lista. Si algo
 * aparece acá sin estar en uno de estos cinco grupos, probablemente sea una
 * oración olvidada y no una excepción.
 */
const SIN_TRADUCIR_A_PROPOSITO = new Set([
  // 1 · Lo que hay en el mapa y no es una palabra de acequia: la atribución
  // que exige cada fondo, tal como la pide su licencia, una tecla, un sistema de
  // coordenadas, una unidad y el nombre de un formato en un botón.
  'Esri World Imagery',
  'Tiles &copy; Esri',
  'Map data: &copy; OpenStreetMap contributors, SRTM | Map style: &copy; OpenTopoMap (CC-BY-SA)',
  '[Vista3D] MapLibre:',
  'ESC',
  'UTM',
  'EV',
  'KML',
  'L/min',
  'L/s',
  'm³/h',
  'GJ',
  'GPX',

  // 2 · El mensaje de otro sistema, usado como clave para reconocerlo.
  'User already registered',

  // 2b · Nombres propios de fuentes y una unidad, del anexo del informe. No
  // hay nada que traducir en ninguno: «Esri World Imagery» es el nombre de
  // un servicio y `Ksat` es un símbolo con su unidad.
  'Esri World Imagery.',
  'NASA POWER / Open-Meteo',
  'Ksat mm/h',
  'Arte y Tierra · arteytierra.org',
  // El mismo pie, en las tres páginas legales, donde al lado hay un
  // enlace y el separador queda del lado del texto.
  'Arte y Tierra · arteytierra.org ·',

  // 3 · Nombres propios: la marca, un medio de pago, dos formatos de
  // archivo y un valor de atributo de SVG.
  'Arte y Tierra',
  'Mercado Pago',
  'xMidYMid slice',
  'DXF (AutoCAD)',
  'KML (Google Earth)',
  'CSV',

  // 4 · Lo que se guarda o se compara. Los nombres de los objetos del plano ya
  // no están acá: nacen con `t()`, en el idioma de quien los pone, y desde ahí
  // son del proyecto.
  //
  // El título del manual del que sale la curva de consumo de agua del
  // ganado. Es una cita: el nombre de una publicación no se traduce, porque
  // quien la vaya a buscar la busca por ese nombre.
  'Nutrient Requirements of Beef Cattle',

  // 5 · Constantes de módulo que se traducen donde se dibujan, igual que los
  // bloques declarados arriba, pero que no son un bloque recortable: una es
  // una sola oración (`SIN_VIENTO`), otra vive dentro de la función
  // (`ORDEN_ANALISIS`) y la tercera es el valor por defecto de una prop.
  'Falta la dirección del viento: calculá el clima (pestaña Clima) o elegí en el panel el rumbo del que entra.',
  'Caminos y accesos',
  'Salud del cálculo',

  // 6 · Siglas y nombres de formato, que la red de una palabra de la 2d-4
  // empezó a ver. Ninguno es una palabra castellana: son el nombre de un
  // formato de archivo, un cociente escrito como fórmula y los dos
  // conmutadores de la barra de estado, que en un programa de CAD se llaman
  // así en cualquier idioma —es la convención del oficio y no una
  // traducción pendiente—.
  'PNG',
  'CAD',
  'DXF',
  'GeoTIFF',
  'SNAP',
  'ORTO',
  'P/ETP',
  'ETP',
  // El equivalente vaca por hectárea, rótulo del campo de receptividad del
  // master plan. «EV» es la unidad de Cocimano, Lange y Menvielle y «ha» es
  // universal: no hay ninguna palabra adentro.
  'EV/ha',
  // 2d-27 · las abreviaturas de las dos tablas del calendario. Son símbolos de
  // columna, no palabras: «Tmin» es Tmin en los cuatro idiomas, y «Precip» y
  // «Bal.» son la misma abreviatura en portugués. Al lado de ellas, «Mes»,
  // «Lluvia» y «Balance» sí se traducen, porque sí son palabras.
  'Tmin',
  'Tmed',
  'Tmax',
  'Precip',
  'Bal.',
  'ETc',
  // La marca de sección sin traducir del panel de contexto. Es el código del
  // idioma y no una palabra: traducirlo sería escribir «ES» en portugués.
  'ES',
  // El nombre con el que `RedServiciosPanel` arma el único grupo de viviendas
  // que hoy se puede cargar. `demandaConjunto` lo pide porque está preparado
  // para varios grupos distintos, pero ninguna pantalla lo imprime: es un
  // rótulo interno. El día que la interfaz deje nombrar los grupos, el nombre
  // lo escribe quien diseña y deja de ser una constante del código.
  'Viviendas iguales',
  // La moneda y la unidad del carbono, que se escriben igual en los cuatro
  // idiomas.
  'USD',
  't CO₂e',
  't CO₂e/ha',

  // 6b · Palabras del protocolo y del lenguaje, que aparecen adentro de una
  // función declarada como bloque.
  'POST',
  'DELETE',
  'OK',
  'Content-Type',
  'AbortError',
  'motivoCorte',
  // El cultivo escrito en portugués en el mapa abierto: es la clave con la que
  // se reconoce y no lo que se muestra.
  'cana-de-açúcar',
  'cana-de-açucar',
  // Una nota detrás de su sujeto: no hay palabra propia que traducir.
  '{alambre}: {nota}',
  '{que} ({detalle})',

  // 7 · Referencias bibliográficas. El nombre de un trabajo publicado se
  // escribe como lo publicó su autor: quien lo vaya a buscar lo busca así.
  // Es la misma regla que «Nutrient Requirements of Beef Cattle» del grupo 4,
  // un grupo más arriba, y la que hace falta para que `FUENTES_POR_QUE`
  // pueda estar declarado: el `tema` de cada fuente se traduce y la `cita`
  // no.
  'Jenny, H. (1941). Factors of Soil Formation: A System of Quantitative Pedology. McGraw-Hill.',
  'Jenny, H. & Leonard, C. D. (1934). Functional relationships between soil properties and rainfall. Soil Science 38:363-381.',
  'UNEP, World Atlas of Desertification (1992), índice de aridez precipitación/evapotranspiración potencial.',
  'Soil Survey Staff (2014). Keys to Soil Taxonomy, 12.ª ed., USDA-NRCS. Regímenes de temperatura del suelo.',
  'Davidson, E. A. & Janssens, I. A. (2006). Temperature sensitivity of soil carbon decomposition and feedbacks to climate change. Nature 440:165-173.',
  'Linn, D. M. & Doran, J. W. (1984). Effect of water-filled pore space on CO₂ and N₂O production in tilled and nontilled soils. Soil Science Society of America Journal 48:1267-1272.',
  'Birch, H. F. (1958). The effect of soil drying on humus decomposition and nitrogen availability. Plant and Soil 10:9-31.',
  'Jobbágy, E. G. & Jackson, R. B. (2000). The vertical distribution of soil organic carbon and its relation to climate and vegetation. Ecological Applications 10(2):423-436.',
]);

// ## El límite de esta red, medido
//
// La red de una palabra corre sobre el texto suelto del JSX y **no** sobre los
// literales. Es una decisión y no un descuido, y se midió antes de tomarla
// —que es justo lo que no se hizo con el medidor de la cáscara, cuyo límite
// estuvo declarado en un comentario dos fases sin que nadie lo midiera—.
//
// Con el mínimo en una palabra sobre los literales aparecen **unos quince
// rótulos de pantalla más**: los cuatro `title` de las transformaciones
// («Escalar», «Rotar», «Filas», «Columnas»), «Latitud» y «Longitud» de la
// barra de estado, y —el más visible— las cuatro sub-pestañas del panel de
// represas, que viven en `SUBS_REPRESA` de `riel.tsx`, un bloque que nadie
// declaró como indirecto y que por eso no estaba ni traducido ni exigido.
//
// El precio son unas veinticinco declaraciones y tres filtros nuevos: las
// rutas de módulo (`@/lib/…`, `./ClimaPanel`), los nombres de tecla de
// `KeyboardEvent` («Enter», «Escape», «ArrowLeft») y los discriminantes en
// camello (`arcSolar`, `matrizRect`). Vale la pena y no entra en esta
// rebanada: queda medido acá en vez de quedar supuesto.

/**
 * Literales de plantilla de una pantalla declarada que **no** se traducen.
 *
 * Con cada `${…}` normalizado a `${}`, así que lo que hay que mirar al
 * agregar uno acá es la prosa: si cambia, la declaración se rompe y hay que
 * volver a decidir.
 *
 * Acá estuvieron hasta el 26/12/2026 los nombres y las notas de lo que la app
 * pone en el plano, con el argumento de que se guardan. Se guardan, sí, pero
 * los lee quien los puso: ahora nacen con `t()` en su idioma.
 */
const PLANTILLAS_SIN_TRADUCIR = new Set([
  // El registro del servidor, para quien mantiene la app.
  '[requierePlan ${}] feature=${}',
  // La fuente de la lluvia satelital y la de Daymet: producto, celda y años.
  'CHIRPS ~5 km (${} años)',
  'Daymet V4 R1, celda de 1 km (promedio ${}–${}) — Thornton et al., ORNL DAAC',
  // Y una que no es un rótulo de pantalla aunque viva en un panel: el
  // «0,5 L/s (6 artefactos × 10 viviendas)» de la red de servicios no se
  // imprime en la pestaña, viaja en el resumen que lee el informe. Hasta la
  // 2d-34 el argumento era que el informe estaba todo en castellano y meter
  // una línea portuguesa sería peor; ahora el informe habla portugués y esta
  // línea es lo que queda en castellano adentro. Es la deuda de
  // `lib/hidraulica.ts`, que arma el caudal con un ternario adentro del
  // literal y entra con la tajada de la red de agua.
  '${} L/s (${} artefactos${viviendas > 1 ?',
  // Nombre propio de la fuente más el año de la capa: no hay palabra que
  // traducir. La oración que la acompaña en el cuerpo del informe sí se
  // traduce.
  'ESA WorldCover ${}',
  'ESA WorldCover 10 m (${}).',
]);

// Los rótulos de la leyenda del PNG —«Elevación del predio (120–340 m)»,
// «Hipsométrico global», «Curvas de nivel (cada 5 m)»— **no** están acá y
// estuvieron a punto de estarlo. Parecen nombres de capa y no lo son: la
// leyenda se arma al entrar en modo captura, se puede editar ahí mismo y no
// se guarda en el proyecto. Es papel, o sea pantalla. Se traducen.

/** El archivo sin comentarios, para no leer un ejemplo de un docblock. */
function sinComentarios(fuente: string): string {
  return fuente
    .replace(/\/\*[\s\S]*?\*\//g, ' ')
    .replace(/(?<![:/])\/\/[^\n]*/g, ' ');
}

/**
 * Si un literal parece una oración de pantalla y no un nombre de clase.
 *
 * Más exigente que `esProsa`: pide `minimo` palabras con letras de verdad,
 * porque sobre **todos** los literales del archivo los rótulos de una palabra
 * entran por los diccionarios de datos y por los `id`. Dos es el default y es
 * lo que corresponde a un literal suelto.
 *
 * El texto suelto del JSX pide **una**, y la diferencia no es un ajuste fino:
 * un `<span>Orden</span>` no puede ser un `id` ni una clase ni un
 * discriminante, porque está entre dos etiquetas. Ahí una palabra en
 * mayúscula es un rótulo de pantalla y nada más. Con dos se escapaban ocho.
 */
function pareceOracion(crudo: string, minimo = 2): boolean {
  const v = sinMarcado(crudo);
  if (!esProsa(v)) return false;
  if (v === 'use client' || v === 'use server') return false;
  if (v.startsWith('http') || v.includes('linear-gradient') || v.includes('[role=')) {
    return false;
  }
  // Una hoja de estilos escrita adentro de un `<style>`: `@media print { … }`.
  // No es texto de pantalla y no hay nada que decidir sobre ella, así que no
  // entra por una lista de excepciones —donde habría que pegar trescientos
  // caracteres de CSS y volver a pegarlos cada vez que cambie una regla— sino
  // por acá, junto con el `linear-gradient` y los datos de un `path`. El
  // informe trae dos de estas y las entregas de papel traen más.
  if (/@media|@page|!important/.test(v)) return false;
  if (/(^|\s)(w|h|p[xytblr]?|m[xytblr]?|text|bg|border|rounded|gap|flex|opacity|translate|max|min|z|duration|transition|overflow|cursor|shrink|grid|absolute|relative|fixed|ring|accent|leading|tracking|space)-/.test(v)) {
    return false;
  }
  // Un string de clases: todas las palabras en minúscula y sin acentos.
  // `flex items-center justify-between` no lleva ningún guión que delate a
  // las dos primeras, pero tampoco lleva una mayúscula ni una tilde, y una
  // oración de pantalla de dos palabras o más siempre lleva una de las dos.
  //
  // El precio es que un `keywords: 'arrastrar mover'` sin traducir se
  // escaparía de esta red. Es el precio más barato de los que había.
  if (!/[A-ZÁÉÍÓÚÑ]/.test(v) && !/[áéíóúñ¿¡]/.test(v)) return false;
  // Los datos de un `path` de SVG: `M17.64 9.2c0-.637…`.
  if (/^[A-Za-z][\d.]/.test(v)) return false;
  return palabrasTraducibles(v) >= minimo;
}

/**
 * Un literal con HTML o con estilos en línea, leído como lo lee una persona.
 *
 * Los marcadores del mapa se arman así —`L.divIcon({ html: '<div …>' })`—, y lo
 * que alguien lee ahí es el texto entre etiquetas y el `title`. Una lista de
 * declaraciones sola, `top:-8px;color:#fff`, no dice nada.
 */
function sinMarcado(v: string): string {
  if (/^[\s\w-]+:[^;]+;/.test(v) && v.split(';').every((p) => !p.trim() || /^\s*[a-z-]+\s*:/.test(p))) return '';
  if (!/<[a-z]+[\s>]/i.test(v)) return v;
  const titulos = [...v.matchAll(/\btitle="([^"]*)"/g)].map((m) => m[1] ?? '');
  return [v.replace(/<[^>]*>/g, ' '), ...titulos].join(' ').replace(/\s+/g, ' ').trim();
}

/**
 * Las palabras función del castellano que aparecen en cualquier oración.
 *
 * Es el criterio con el que `textoJsxDe` decide si un tramo con paréntesis es
 * prosa o resto de código. Se cuentan **distintas** —un `de` repetido no
 * suma dos— y van sin acento a propósito: el `\b` de JavaScript es ASCII, así
 * que `\bmás\b` no engancha nunca y poner la palabra sería engañarse. Con
 * las que quedan alcanza: ninguna oración de pantalla de este repo tiene
 * menos de dos.
 */
const PALABRAS_FUNCION =
  /\b(?:de|del|la|el|los|las|un|una|que|con|por|para|en|al|lo|se|su|sus|y|o|si|no|es|son|como|cada|entre|sobre|hasta|desde|sin)\b/gi;

function palabrasDeFuncion(t: string): number {
  return new Set(t.toLowerCase().match(PALABRAS_FUNCION) ?? []).size;
}

/**
 * La prosa escrita suelta entre etiquetas: `<p>Hola que tal</p>`.
 *
 * El nodo se captura **entero, con las interpolaciones adentro**, y las marcas
 * se borran antes de leerlo. Hasta la 2d-4 el rango no admitía llaves
 * —`>([^<>{}]{4,}?)<`— con el argumento de que una oración traducida se
 * escribe `{t('Hola')}` y queda descartada sola. Es cierto, y además
 * descartaba el nodo entero en cuanto había un `{dato}` **en el medio de la
 * prosa**, que es como está escrita la mitad de la app. Así seguía
 * «Trabajo sin guardar del {fecha}», en castellano y en un archivo declarado
 * traducido desde la 2b. Es el mismo error que tenía el medidor de la
 * cáscara, que la 2d-3 arregló allá y no acá: el mismo criterio escrito en
 * dos archivos se corrige una vez y sigue mal en el otro.
 *
 * Y la degradación es mejor que antes, no peor: que un nodo tenga prosa **y**
 * una marca es por sí mismo una falla, porque la forma correcta
 * —`{t('… {x} …', { x })}`— es un nodo de llaves y después de borrarlas no
 * queda ninguna palabra. Así que no hay que comparar con nada: alcanza con
 * que quede una palabra en pie.
 *
 * Cruza saltos de línea, porque el formateador parte las oraciones largas en
 * varias líneas. Un tramo con punto y coma o con un igual es código y no
 * texto.
 *
 * ## El tercer error: el paréntesis
 *
 * Hasta la 2d-31 un paréntesis **adentro** del texto también descartaba el
 * nodo, por lo que queda de un genérico entre dos `<`: `, opts: Omit`,
 * `Math.abs(u - metros80px)`. El precio era que **una oración de pantalla con
 * un paréntesis era invisible**, y había siete en archivos que `TRADUCIDOS`
 * declara traducidos: cinco de `CutFillPanel`, una de `CorteDeForrajeBloque` y
 * una de `PastoreoPanel`.
 *
 * Lo que distingue prosa de resto de genérico no es el signo: es el
 * castellano. Dos palabras función distintas —`de`, `la`, `que`, `con`,
 * `para`— y es una oración; `Math.abs(u - metros80px)` no tiene ninguna.
 *
 * ## El cuarto: las llaves anidadas
 *
 * El rango admitía una interpolación `\{[^{}]*\}` sin llaves adentro, y una
 * con un literal de plantilla las tiene: `` {xs.map(x => `${x.a} ${x.b}`)} ``.
 * Ahí el rango no podía cruzar la interpolación, partía la oración en pedazos
 * y los pedazos se caían por el filtro de `=>`. Así se escapaba el párrafo de
 * `PastoreoPanel`, que es además **casi gemelo de uno que sí está
 * traducido** en `ProduccionPanel`: la oración quedó atrás en una edición y
 * el guardia no podía verla. Un nivel de anidación alcanza, y va en los dos
 * lugares: en el rango que captura y en el borrado que lo limpia.
 *
 * ## El quinto, que lo trajo el cuarto: la llave que abre otro JSX
 *
 * Al admitir llaves anidadas, la 2d-31 les dejó pasar el `<` y el `>`. Con
 * eso una interpolación que **abre otro JSX** —`{cond && <p>Texto</p>}`—
 * también entra en el rango, así que un nodo de afuera se la come entera y el
 * borrado de marcas se lleva el texto de adentro. El agujero se abrió del
 * lado peligroso, que es el que no se nota: siete oraciones de
 * `CutFillPanel.tsx` —archivo declarado traducido desde la 2d-4— quedaron
 * invisibles ese día, y entre ellas las dos notas de cómo se calcula el muro.
 *
 * Así que la anidación se admite **sin ángulos adentro**: un literal de
 * plantilla pasa y un JSX anidado vuelve a cortar el rango, que es lo que
 * corresponde, porque el nodo de adentro se mide por su cuenta. Lo encontró
 * el medidor de la cáscara al recibir el mismo arreglo, y es la tercera vez
 * que este criterio escrito en dos archivos se corrige en uno solo.
 *
 * ## El sexto: el cuerpo de una función entre dos genéricos
 *
 * Éste falló del lado bueno, y conviene decirlo porque es el único: acusó una
 * oración que no existe en vez de callarse una que sí. La 2d-35 agregó
 * `generateMetadata(): Promise<Metadata>` a `/guia`, y con eso un `>` que no
 * cierra ninguna etiqueta quedó arriba de un `const SECCIONES: Array<…>`. El
 * rango los unió, el borrado de llaves se llevó el cuerpo entero de la
 * función y lo que quedó —`const SECCIONES: Array`— no tiene punto y coma, ni
 * igual, ni paréntesis, así que pasó todos los filtros.
 *
 * Lo que lo distingue de un nodo de verdad es la llave: una interpolación de
 * JSX no lleva un punto y coma adentro —`{x ? 'a' : 'b'}`, `{t('…')}`— y el
 * cuerpo de una función siempre lo lleva. Así que una llave con `;` corta el
 * nodo. Es un filtro que **tapa** algo, al revés que los cinco de arriba, y
 * por eso se verificó antes de ponerlo: sobre las cincuenta y cinco pantallas
 * declaradas, lo único que deja de ver es exactamente este falso positivo.
 */
function textoJsxDe(fuente: string): string[] {
  const out: string[] = [];
  for (const m of fuente.matchAll(/>((?:[^<>{}]|\{(?:[^<>{}]|\{[^<>{}]*\})*\})+)</gs)) {
    // Un `=>` no cierra ninguna etiqueta. Una firma como
    // `(l: Layout) => Promise<{ ok: boolean }>` deja un `> Promise<` que se
    // lee igual que el texto entre dos etiquetas, y desde que el mínimo es
    // una palabra eso se acusa. El filtro de `=>` de más abajo no lo ve,
    // porque la flecha queda a la izquierda del `>` y no adentro del texto.
    if (m.index !== undefined && fuente[m.index - 1] === '=') continue;
    // Una llave que no cierra antes del `<` es el arranque de un condicional
    // —`… del lugar.{bioma.ecorregion && <>…`—: se corta ahí, porque si no el
    // filtro de `&&` de abajo descarta la oración entera que viene antes.
    // Era el caso de la nota al pie del panel de contexto.
    const crudo = (m[1] ?? '').replace(/\{(?:[^<>{}]|\{[^<>{}]*\})*$/, ' ');
    // Una llave con un punto y coma adentro no es una interpolación: es el
    // cuerpo de una función, y lo que vino después no es un nodo de texto.
    // Ver el sexto apartado del docblock.
    if ([...crudo.matchAll(/\{(?:[^<>{}]|\{[^<>{}]*\})*\}/g)]
      .some((l) => l[0].includes(';'))) continue;
    // Cada interpolación, borrada antes de leer: el dato no se traduce, y lo
    // que importa es si quedó prosa castellana alrededor.
    const t = crudo
      .replace(/\{(?:[^<>{}]|\{[^<>{}]*\})*\}/g, ' ')
      .split(/\s+/)
      .join(' ')
      .trim();
    if (!t) continue;
    // Un pipe escapado va con UNA barra: con dos, el patrón queda con una
    // alternativa vacía y entonces descarta todo. Pasaba.
    if (/[;=]|&&|\|\||=>|^\)|\($/.test(t)) continue;
    // Un arranque con coma o con punto es lo que queda de un genérico de
    // TypeScript entre dos `<`: `, opts: Omit`.
    if (/^[,.:;]/.test(t)) continue;
    // Y si tiene un paréntesis, que lo diga el castellano y no el signo.
    if (/[()]/.test(t) && palabrasDeFuncion(t) < 2) continue;
    out.push(t);
  }
  return out;
}

/**
 * Los literales de plantilla —los de comilla invertida— con su forma estable.
 *
 * `literalesDe` mira la comilla simple y la doble. La invertida es la tercera
 * manera de escribir una oración con un valor adentro, y era la única que no
 * mira nadie: ahí vivían el aviso del trazado por crestas y el tooltip de la
 * ETP de cada mes, los dos en castellano en archivos declarados.
 *
 * Cada `${…}` se normaliza a `${}`, y eso es a propósito: la declaración de
 * abajo tiene que romperse cuando alguien le cambia **la prosa** y no cuando
 * le cambia la expresión de adentro. `Represa ${i + 1}` y `Represa ${n}` son
 * el mismo rótulo.
 */
function plantillasDe(fuente: string): string[] {
  const out: string[] = [];
  for (const m of fuente.matchAll(/`((?:[^`\\]|\\.)*)`/gs)) {
    const v = (m[1] ?? '')
      .replace(/\$\{(?:[^{}]|\{[^{}]*\})*\}/g, '\u0000')
      .split(/\s+/)
      .join(' ')
      .trim();
    if (v) out.push(v.replace(/\u0000/g, '${}'));
  }
  return out;
}

/**
 * Si un literal de plantilla es una oración de pantalla.
 *
 * Las plantillas son, en su enorme mayoría, cadenas de clases de Tailwind y
 * URLs. El filtro es el de `pareceOracion` con las marcas ya normalizadas, y
 * pide dos palabras: una sola palabra con un `${}` al lado es casi siempre un
 * identificador compuesto.
 */
function pareceOracionDePlantilla(v: string): boolean {
  // Una ruta o una URL no tiene espacios y una oración sí: ese es el filtro,
  // y no «tiene una barra», que era el de antes. La diferencia no es
  // teórica —la barra aparece en «mm/h», en «L/s» y en «c/u»— y dejaba
  // pasar prosa de verdad: lo acusó la 2d-19, con dos plantillas en pantallas
  // ya declaradas traducidas.
  if (!/\s/.test(v)) return false;
  return pareceOracion(v.replace(/\$\{\}/g, '{x}'), 2);
}

function leer(rel: string): string {
  return fs.readFileSync(path.join(RAIZ, rel), 'utf8');
}

/**
 * Desescapa un literal de TypeScript a la cadena que existe en memoria.
 *
 * Los dos extractores tienen que hacer exactamente esto, y por eso es una
 * función y no dos líneas repetidas: la primera corrida de este guardia acusó
 * como «sin traducir» una clave que estaba, porque uno de los dos dejaba el
 * `\n` escrito con barra y el otro no. El catálogo tiene el salto de línea de
 * verdad.
 */
function desescapar(crudo: string): string {
  return crudo
    .replace(/\\n/g, '\n')
    .replace(/\\'/g, "'")
    .replace(/\\"/g, '"');
}

/**
 * Los primeros argumentos literales de cada `t('…')` y cada `tr('…')`.
 *
 * El `tr?` no es cosmética: sin él la cobertura de la rebanada anterior
 * dejaba afuera **todas** las oraciones con énfasis, que son justo las que
 * pasan por `tr()`. El patrón pedía `t(` y en `tr(` no coincide. Estaban
 * traducidas, pero por disciplina y no porque el test lo exigiera: si
 * alguien le hubiera cambiado una coma a una de esas seis oraciones, el
 * test de huérfanas la habría acusado y el de cobertura no habría dicho
 * nada.
 *
 * Y la oración de respaldo de un error atrapado: `falla(e, 'No se pudo …')` y
 * `avisoDeFalla(e, '…')` —o `avisoDeArchivo`— la traducen por dentro.
 */
function clavesDe(fuente: string): string[] {
  const out: string[] = [];
  const re = /\b(?:tr?\(|(?:falla|avisoDeFalla|avisoDeArchivo)\(\s*\w+\s*,)\s*(['"])((?:[^\\\n]|\\.)*?)\1/g;
  for (const m of fuente.matchAll(re)) {
    const crudo = m[2];
    if (crudo) out.push(desescapar(crudo));
  }
  return out;
}

/**
 * Todos los literales de un archivo, sin filtrar, de las dos comillas.
 *
 * La doble no es un detalle: en JSX un atributo se escribe
 * `title="Texto"` con comilla doble, así que mirar sólo la simple deja
 * afuera justamente la forma en que se escribe un texto **sin** traducir
 * —el traducido va `title={t('Texto')}`, entre llaves y con simple—.
 */
function literalesDe(fuente: string): string[] {
  const out: string[] = [];
  const re = /'((?:[^'\\\n]|\\.)*)'|"((?:[^"\\\n]|\\.)*)"/g;
  for (const m of fuente.matchAll(re)) {
    const v = m[1] ?? m[2];
    if (v) out.push(desescapar(v));
  }
  return out;
}

/**
 * Desde la **declaración** de `nombre` hasta el `}` o el `]` que cierra en la
 * primera columna.
 *
 * Alcanza porque los bloques declarados son de primer nivel y el formato del
 * repo cierra ahí; si alguno dejara de cumplirlo, el bloque saldría vacío y el
 * test de más arriba lo acusa.
 *
 * Lo de la declaración no es un detalle: esto buscaba la **primera mención**
 * del nombre, y eso se equivocó dos veces. En la 2d-1 `clasificarAridez`
 * recortó desde una llamada trescientas líneas antes de la declaración y el
 * bloque salió vacío. En la 2d-2 las tres tablas del balance quedaron
 * nombradas en el docblock del módulo —arriba de todo— y el recorte arrancó
 * ahí, se llevó las ocho citas de fuente por delante y las exigió traducidas.
 * Las dos veces el error fue el mismo: **escribir el nombre de una tabla en
 * prosa, arriba, no debería cambiar lo que el test exige.** Si no hay
 * declaración reconocible se vuelve al comportamiento viejo, que para un
 * objeto con métodos sigue siendo lo que hay.
 *
 * Una constante que es una sola cadena no tiene llave que la cierre: termina en
 * su punto y coma. Sin eso el recorte seguía hasta la próxima llave y exigía
 * traducir las URL y los códigos de banda que venían abajo. Y el tipo escrito en
 * la misma línea —`Record<Clase, {` … `}> = {`— tampoco la cierra, ni la llave
 * que termina los argumentos de una función: `}): Manejo[] {`.
 */
function bloque(fuente: string, nombre: string): string {
  const cadena = new RegExp(`\\bconst\\s+${nombre}\\s*=\\s*'(?:[^'\\\\\\n]|\\\\.)*';`).exec(fuente);
  if (cadena) return cadena[0];
  const decl = new RegExp(`\\b(?:const|let|var|function|class|enum)\\s+${nombre}\\b`)
    .exec(fuente);
  const i = decl ? decl.index : fuente.indexOf(nombre);
  if (i < 0) return '';
  const j = fuente.slice(i).search(/\n[}\]](?!>|[^\n]*\{\n)/);
  return j < 0 ? fuente.slice(i) : fuente.slice(i, i + j);
}

/**
 * El bloque sin el valor de los campos declarados en `salvo`.
 *
 * Saca tanto un literal —`cientifico: 'Coffea arabica'`— como un arreglo
 * —`koppen: ['Af', 'Am']`—, que son las dos formas en que un campo de dato
 * aparece en una tabla de este repo. Deja el nombre del campo escrito, así el
 * recorte se ve en un `console.log` si alguna vez hace falta mirarlo.
 */
function sinCampos(fuente: string, campos: readonly string[]): string {
  let out = fuente;
  for (const campo of campos) {
    const re = new RegExp(
      `\\b${campo}\\s*:\\s*(?:\\[[^\\]]*\\]|'(?:[^'\\\\\\n]|\\\\.)*'`
      + `|"(?:[^"\\\\\\n]|\\\\.)*")`,
      'g',
    );
    out = out.replace(re, `${campo}: (dato)`);
  }
  return out;
}

/** Si un literal es texto de pantalla y no el id de un discriminante. */
function esProsa(v: string): boolean {
  if (v.length < 2) return false;
  if (/^[a-z0-9_.\-]+$/.test(v)) return false;
  // Clases de Tailwind: tienen espacios y mayúsculas como una oración, pero no
  // son texto. Entran por los `icon:` de los arrays de rótulos.
  if (/(^|\s)(w|h|p[xytblr]?|m[xytblr]?|text|bg|border|rounded|gap|flex)-/.test(v)) {
    return false;
  }
  // Un color tampoco. `#E76F51` tiene mayúsculas, así que pasaba por
  // rótulo de una palabra; entra por los `color:` de los diccionarios de
  // datos que esta rebanada declaró.
  if (/^#[0-9a-fA-F]{3,8}$/.test(v)) return false;
  return /[A-ZÁÉÍÓÚÑ¿¡]/.test(v) || /\s/.test(v) || /[áéíóúñ]/.test(v);
}

const clavesEnPantalla = new Set<string>();
for (const rel of TRADUCIDOS) for (const k of clavesDe(leer(rel))) clavesEnPantalla.add(k);

const clavesIndirectas = new Set<string>();
for (const { rel, nombre, salvo, todo } of BLOQUES_INDIRECTOS) {
  // Sin comentarios: un literal escrito en un comentario no es un rótulo de
  // pantalla y no tiene por qué estar traducido. Lo acusó el arreglo de
  // `bloque()`, que al arrancar en la declaración llegó hasta un comentario
  // de `riel.tsx` que nombra «Más…» y lo exigió en el catálogo.
  //
  // Y la lista de lo que no se traduce a propósito vale también acá. Hasta
  // la 2d-18 sólo la miraba la red de las oraciones sueltas, y eso dejaba un
  // bloque declarado sin forma de contener una cita: `FUENTES_POR_QUE` son
  // ocho temas —que se traducen— al lado de las ocho referencias
  // bibliográficas —que no, porque quien va a buscar el trabajo lo busca por
  // el nombre con el que se publicó—. La alternativa era meter las ocho
  // citas en el catálogo idénticas a su clave, y eso es mentirle al lector
  // del catálogo y mandar bytes de más a toda pantalla traducida.
  const crudo = bloque(sinComentarios(leer(rel)), nombre);
  for (const v of literalesDe(salvo ? sinCampos(crudo, salvo) : crudo)) {
    if ((todo || esProsa(v)) && !SIN_TRADUCIR_A_PROPOSITO.has(v)) clavesIndirectas.add(v);
  }
}

/**
 * Los motores que arman sus oraciones con el contrato `Aviso`: se buscan solos,
 * por el `import`. Que cada una tenga portugués lo mira `marcasConValor.test.ts`;
 * acá hacen falta para saber que sus claves siguen escritas.
 */
const MOTORES_CON_AVISO = fs.readdirSync(path.join(RAIZ, 'lib'), { recursive: true, encoding: 'utf8' })
  .map((f) => `lib/${f.replace(/\\/g, '/')}`)
  .filter((rel) => /\.ts$/.test(rel) && !rel.startsWith('lib/textos/'))
  .filter((rel) => /from '(?:\.{1,2}\/|@\/lib\/)aviso'/.test(leer(rel)));

/** Todo lo que está escrito como literal en los archivos declarados. */
const escritoEnElCodigo = new Set<string>();
for (const rel of [...TRADUCIDOS, ...MOTORES_CON_AVISO, ...new Set(BLOQUES_INDIRECTOS.map((b) => b.rel))]) {
  for (const v of literalesDe(leer(rel))) escritoEnElCodigo.add(v);
}

describe('los textos traducidos', () => {
  it('LAS PANTALLAS DECLARADAS EXISTEN Y LLAMAN A t()', () => {
    for (const rel of TRADUCIDOS) {
      expect(fs.existsSync(path.join(RAIZ, rel)), rel).toBe(true);
      expect(clavesDe(leer(rel)).length, rel).toBeGreaterThan(0);
    }
  });

  it('LOS BLOQUES INDIRECTOS EXISTEN Y TIENEN TEXTO', () => {
    for (const { rel, nombre, todo } of BLOQUES_INDIRECTOS) {
      const b = bloque(leer(rel), nombre);
      expect(b.length, `${rel} → ${nombre}`).toBeGreaterThan(0);
      expect(literalesDe(b).filter((v) => todo || esProsa(v)).length, `${rel} → ${nombre}`).toBeGreaterThan(0);
    }
  });

  it('TODA ORACIÓN DE ESAS PANTALLAS TIENE PORTUGUÉS', () => {
    const faltan = [...clavesEnPantalla].filter((k) => !(k in pt));
    expect(faltan, `sin traducir:\n${faltan.join('\n')}`).toEqual([]);
  });

  it('NINGUNA ORACIÓN DE UNA PANTALLA DECLARADA SE QUEDÓ SIN t()', () => {
    // La red que faltaba, y la que atrapa el olvido más fácil de todos.
    //
    // La cobertura de arriba pregunta si el catálogo tiene lo que `t()` le
    // pide: una oración que nunca llegó a `t()` no aparece en ninguna de las
    // dos direcciones, y la pantalla queda declarada traducida con prosa en
    // castellano adentro. Pasó: `MapaTerrenoApp` entró en la lista con
    // dieciocho oraciones sin traducir —los avisos de exportación, los dos
    // carteles de la barra de dibujo, el onboarding— y los tests dijeron
    // 100 % de cobertura.
    const sueltas: string[] = [];
    for (const rel of TRADUCIDOS) {
      if (SOLO_SUS_ERRORES.has(rel)) continue;
      const fuente = sinComentarios(leer(rel));
      const propias = new Set(clavesDe(fuente));
      for (const { rel: r, nombre } of BLOQUES_INDIRECTOS) {
        if (r === rel) for (const v of literalesDe(bloque(fuente, nombre))) propias.add(v);
      }
      // Las tres formas de escribir una oración, con el mínimo de palabras
      // que le corresponde a cada una. El texto suelto del JSX pide una
      // sola: entre dos etiquetas no puede haber un `id` ni una clase.
      for (const v of literalesDe(fuente)) {
        if (pareceOracion(v) && !propias.has(v) && !SIN_TRADUCIR_A_PROPOSITO.has(v)) {
          sueltas.push(`${rel}: ${v}`);
        }
      }
      for (const v of textoJsxDe(fuente)) {
        if (pareceOracion(v, 1) && !propias.has(v) && !SIN_TRADUCIR_A_PROPOSITO.has(v)) {
          sueltas.push(`${rel}: ${v}`);
        }
      }
      for (const v of plantillasDe(fuente)) {
        if (pareceOracionDePlantilla(v) && !PLANTILLAS_SIN_TRADUCIR.has(v)) {
          sueltas.push(`${rel}: \`${v}\``);
        }
      }
    }
    expect([...new Set(sueltas)], `sin pasar por t():\n${sueltas.join('\n')}`).toEqual([]);
  });

  it('TODO RÓTULO TRADUCIDO EN EL BORDE TIENE PORTUGUÉS', () => {
    const faltan = [...clavesIndirectas].filter((k) => !(k in pt));
    expect(faltan, `sin traducir:\n${faltan.join('\n')}`).toEqual([]);
  });

  it('NINGUNA ENTRADA DEL CATÁLOGO QUEDÓ HUÉRFANA', () => {
    // La dirección que atrapa una edición: si le cambiaron una coma a la
    // oración, la clave vieja ya no está escrita en ninguna parte.
    const sobran = Object.keys(pt).filter((k) => !escritoEnElCodigo.has(k));
    expect(sobran, `ya no está escrito en el código:\n${sobran.join('\n')}`).toEqual([]);
  });

  it('LAS MARCAS {asi} SOBREVIVEN A LA TRADUCCIÓN', () => {
    // El que miente en vez de degradar: sin la marca, el número no sale.
    for (const [es, trad] of Object.entries(pt)) {
      expect(marcasDe(trad).sort(), es).toEqual(marcasDe(es).sort());
    }
  });

  it('EL ÉNFASIS *ASI* SOBREVIVE A LA TRADUCCIÓN', () => {
    // Mismo riesgo que las marcas, un grado menos grave: si la traducción
    // perdió el asterisco, se pierde la negrita; si quedó sin cerrar, aparece
    // un asterisco suelto en pantalla.
    for (const [es, trad] of Object.entries(pt)) {
      const enEs = partirEnfasis(es).filter((t) => t.fuerte).length;
      const enTrad = partirEnfasis(trad).filter((t) => t.fuerte).length;
      expect(enTrad, es).toBe(enEs);
      expect((trad.match(/\*/g) ?? []).length % 2, es).toBe(0);
    }
  });

  it('NINGUNA CLAVE ESTÁ ESCRITA DOS VECES', () => {
    // Un objeto literal con dos propiedades del mismo nombre se queda con la
    // última, y la primera desaparece **en silencio**. `tsc --noEmit` con el
    // tsconfig de la app lo deja pasar; lo acusó `next build`, que corre con
    // otra configuración, en la 2d-5 —«Riego» repetido, con la misma
    // traducción de los dos lados, así que el efecto fue nulo y el aviso
    // gratis—. Si alguna vez difieren, la pantalla cambia de texto y ningún
    // test se pone rojo. Se lee el archivo como texto porque en el objeto ya
    // importado la repetición no existe: es justo lo que la hace invisible.
    const fuente = fs.readFileSync(path.join(RAIZ, 'lib/textos/pt.ts'), 'utf8');
    const claves = [...fuente.matchAll(/^ {2}('(?:[^'\\]|\\.)*')\s*:/gm)]
      .map((m) => m[1]!);
    const repetidas = claves.filter((k, i) => claves.indexOf(k) !== i);
    expect([...new Set(repetidas)], `escritas dos veces:\n${repetidas.join('\n')}`)
      .toEqual([]);
  });

  /**
   * Cinco textos de pantalla y de papel mandaban a leer un archivo del código:
   * «(ver `etapas.ts`)» salía al pie de la planilla de replanteo.
   */
  it('NINGÚN TEXTO MANDA A LEER UN ARCHIVO DEL CÓDIGO', () => {
    const nombran = Object.entries(pt).flat().filter(s => /\b[\w/-]+\.(tsx?|mjs|sql)\b/.test(s));
    expect(nombran).toEqual([]);
  });

  it('NINGUNA TRADUCCIÓN ESTÁ VACÍA', () => {
    for (const [es, trad] of Object.entries(pt)) {
      expect(trad.trim().length, es).toBeGreaterThan(0);
    }
  });

  it('UNA ORACIÓN IGUAL A SU CLAVE ESTÁ DECLARADA', () => {
    const iguales = Object.entries(pt)
      .filter(([es, trad]) => es === trad)
      .map(([es]) => es)
      .filter((es) => palabrasTraducibles(es) >= PALABRAS_PARA_SOSPECHAR)
      .filter((es) => !IGUALES_A_PROPOSITO.has(es));
    expect(iguales, `¿sin traducir?\n${iguales.join('\n')}`).toEqual([]);
  });

  it('EL AVISO DE RESTAURAR PROMETE LOS NOMBRES QUE VAN A QUEDAR', () => {
    // El aviso del botón «Restaurar carpetas de la Escala» enumera las ocho
    // carpetas que el botón crea. Se guardan en castellano y se muestran con
    // `nombreDeCapa`, en el idioma de la pantalla: el aviso tiene que nombrar
    // cada una igual que el panel donde van a aparecer.
    const aviso = Object.keys(pt).find((k) => k.startsWith('Crea las 8 carpetas'));
    expect(aviso, 'el aviso del botón ya no está en el catálogo').toBeDefined();
    PLANTILLA_KEYLINE.forEach((nombre, i) => {
      const enElPanel = nombreDeCapa({ id: idKeyline(i), nombre: `${i + 1} · ${nombre}` }, textos('pt'));
      expect(enElPanel).toBe(`${i + 1} · ${pt[nombre]}`);
      expect(pt[aviso!], nombre).toContain(pt[nombre]);
    });
  });

  it('LOS NOMBRES DE PLAN NO SE TRADUCEN: SON EL CATÁLOGO', () => {
    // `packages/config/src/acequia.ts` es la única fuente. Un «Semente» acá
    // sería un quinto plan que no existe.
    for (const [es, trad] of Object.entries(pt)) {
      if (NO_SON_EL_PLAN.has(es)) continue;
      for (const plan of ['Semilla', 'Personal', 'Profesional', 'Estudio']) {
        if (es.includes(plan)) expect(trad, es).toContain(plan);
      }
    }
  });

  it('LA LEY ARGENTINA SE NOMBRA COMO SE LLAMA', () => {
    for (const [es, trad] of Object.entries(pt)) {
      if (es.includes('Ley 24.240')) expect(trad, es).toContain('Ley 24.240');
    }
  });

  it('LA MARCA NO LLEVA ARTÍCULO: NI «O» NI «A»', () => {
    // En castellano la marca aparece siempre pelada —«lo que acequia no
    // calcula», nunca «lo que la acequia no calcula»—: es un nombre propio
    // escrito en minúscula, y no hay un solo «la acequia» en toda la app. El
    // portugués le fue poniendo uno sin decidirlo, y no siempre el mismo:
    // veintinueve «o acequia» y seis «a acequia», repartidos entre rebanadas
    // que no se ven entre sí. Son dos afirmaciones distintas sobre el género
    // de la marca, y ninguna la tomó nadie: el género de una marca en otro
    // idioma es una decisión de marca, no de traducción. Sin artículo el
    // portugués dice exactamente lo que dice la fuente y no hay nada que
    // mantener sincronizado.
    //
    // La red va sobre el valor y no sobre la clave: en castellano «a acequia
    // le falta» es el dativo y es correcto, y el portugués usa «a» para lo
    // mismo —por eso esa oración se dice sin «faltar», para que la red pueda
    // distinguir el artículo de la preposición—.
    const ARTICULOS = new Set([
      'o', 'a', 'ao', 'à', 'do', 'da', 'no', 'na', 'pelo', 'pela',
    ]);
    const pelar = (p: string) =>
      p
        .replace(/^[^0-9A-Za-zÀ-ÿ]+/, '')
        .replace(/[^0-9A-Za-zÀ-ÿ]+$/, '')
        .toLowerCase();
    const conArticulo: string[] = [];
    for (const [es, trad] of Object.entries(pt)) {
      const palabras = trad.split(/\s+/).map(pelar);
      for (let i = 1; i < palabras.length; i += 1) {
        const previa = palabras[i - 1] ?? '';
        if (palabras[i] === 'acequia' && ARTICULOS.has(previa)) {
          conArticulo.push(`«${previa} acequia» · ${es.slice(0, 60)}`);
        }
      }
    }
    expect(conArticulo, `la marca con artículo:\n${conArticulo.join('\n')}`)
      .toEqual([]);
  });
});

describe('la degradación de t()', () => {
  it('EL CASTELLANO NO TOCA NINGÚN CATÁLOGO', () => {
    const t = textos('es');
    expect(t('Una oración que no está en ningún catálogo')).toBe(
      'Una oración que no está en ningún catálogo',
    );
  });

  it('LO QUE FALTA SALE EN CASTELLANO, NO VACÍO NI CON LA CLAVE CRUDA', () => {
    const t = textos('pt');
    expect(t('Esta oración todavía no se tradujo')).toBe('Esta oración todavía no se tradujo');
    expect(t('Ingresar')).toBe('Entrar');
  });

  it('UN CATÁLOGO AUSENTE NO ROMPE NADA', () => {
    // `fr` está en `Locale` y no tiene catálogo: tiene que salir castellano.
    expect(textos('fr')('Ingresar')).toBe('Ingresar');
    expect(traducir(undefined, 'Ingresar')).toBe('Ingresar');
  });

  it('LAS MARCAS SE INTERPOLAN EN LOS DOS IDIOMAS', () => {
    expect(textos('es')('¡Listo! Tu prueba de {dias} días está activa.', { dias: 7 }))
      .toBe('¡Listo! Tu prueba de 7 días está activa.');
    expect(textos('pt')('¡Listo! Tu prueba de {dias} días está activa.', { dias: 7 }))
      .toBe('Pronto! Seu teste de 7 dias está ativo.');
  });

  it('UNA MARCA SIN VALOR QUEDA A LA VISTA Y NO SE COME EL TEXTO', () => {
    // Visible y feo es mejor que silencioso: si falta el valor hay que verlo.
    expect(interpolar('Tu prueba de {dias} días', {})).toBe('Tu prueba de {dias} días');
    expect(interpolar('Tu prueba de {dias} días')).toBe('Tu prueba de {dias} días');
  });

  it('UN CERO SE INTERPOLA, NO SE CAE', () => {
    expect(interpolar('{dias} días', { dias: 0 })).toBe('0 días');
  });
});

describe('el énfasis dentro de la oración', () => {
  it('PARTE LA ORACIÓN EN TRAMOS', () => {
    expect(partirEnfasis('Colocalo *a escala real* sobre el mapa.')).toEqual([
      { texto: 'Colocalo ', fuerte: false },
      { texto: 'a escala real', fuerte: true },
      { texto: ' sobre el mapa.', fuerte: false },
    ]);
  });

  it('UNA ORACIÓN SIN ÉNFASIS ES UN TRAMO SOLO', () => {
    expect(partirEnfasis('Sin nada resaltado')).toEqual([
      { texto: 'Sin nada resaltado', fuerte: false },
    ]);
  });

  it('DOS ÉNFASIS EN LA MISMA ORACIÓN', () => {
    const tramos = partirEnfasis('los *redondos* y los *canteros* se dibujan');
    expect(tramos.filter((t) => t.fuerte).map((t) => t.texto)).toEqual(['redondos', 'canteros']);
  });

  it('UN ASTERISCO SIN CERRAR NO SE COME EL RESTO', () => {
    // Degradar mostrando un asterisco de más es visible y se arregla; comerse
    // media oración sería la mentira silenciosa que esto evita.
    expect(partirEnfasis('Queda *abierto y sigue')).toEqual([
      { texto: 'Queda *abierto y sigue', fuerte: false },
    ]);
  });

  it('EL ÉNFASIS CONVIVE CON LAS MARCAS', () => {
    const tramos = partirEnfasis(interpolar('Hay *{n} swales* en el plano', { n: 3 }));
    expect(tramos.filter((t) => t.fuerte).map((t) => t.texto)).toEqual(['3 swales']);
  });

  it('UNA CADENA VACÍA DEVUELVE UN TRAMO VACÍO, NO UNA LISTA VACÍA', () => {
    expect(partirEnfasis('')).toEqual([{ texto: '', fuerte: false }]);
  });
});
